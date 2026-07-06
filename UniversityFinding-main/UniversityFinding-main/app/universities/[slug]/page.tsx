import Link from 'next/link';
import { MapPin, BadgeCheck, Award, Star, ExternalLink } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { universities, getUniversityBySlug } from '@/lib/data';

export function generateStaticParams() {
  return universities.map((u) => ({ slug: u.slug }));
}

export default function UniversityPage({ params }: { params: { slug: string } }) {
  const uni = getUniversityBySlug(params.slug);
  if (!uni) return <div>Not found</div>;
  const avgRating = (uni.reviews.reduce((s, r) => s + r.rating, 0) / uni.reviews.length).toFixed(1);

  return (
    <div className="container py-8">
      <div className="flex items-center gap-4">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl text-2xl font-bold text-white" style={{ backgroundColor: uni.logoColor }}>
          {uni.shortName.slice(0, 3)}
        </div>
        <div>
          <h1 className="font-display text-3xl font-bold">{uni.name}</h1>
          <div className="mt-2 flex gap-2">
            <Badge variant="secondary"><MapPin className="mr-1 h-3 w-3" /> {uni.city}</Badge>
            {uni.iebAccredited && <Badge className="bg-warning/10 text-warning"><Award className="mr-1 h-3 w-3" /> IEB</Badge>}
          </div>
        </div>
        <Card className="ml-auto p-4 text-center">
          <div className="flex items-center gap-1">
            <Star className="h-5 w-5 fill-warning text-warning" />
            <span className="font-display text-2xl font-bold">{avgRating}</span>
          </div>
        </Card>
      </div>
      <p className="mt-4 text-muted-foreground">{uni.description}</p>
      <Button asChild size="sm" className="mt-4">
        <Link href={`/compare?ids=${uni.slug}`}>Compare</Link>
      </Button>
    </div>
  );
}
