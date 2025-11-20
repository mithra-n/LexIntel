import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, MapPin, Star } from "lucide-react";
import { lawyers } from "@/lib/data";
import placeholderImages from "@/lib/placeholder-images.json";

const mapImage = placeholderImages.placeholderImages.find(p => p.id === 'map-placeholder');

export default function FindLawyerPage() {

    const getLawyerAvatar = (avatarId: string) => {
        return placeholderImages.placeholderImages.find(p => p.id === avatarId);
    }

  return (
    <div className="grid lg:grid-cols-3 gap-6 h-full">
      <div className="lg:col-span-1 flex flex-col gap-6">
        <form className="flex w-full items-center space-x-2">
            <Input type="search" placeholder="Enter your location..." />
            <Button type="submit" size="icon" aria-label="Search">
                <Search className="h-4 w-4" />
            </Button>
        </form>
        <Card className="flex-1">
            <CardHeader>
                <CardTitle>Lawyers Near You</CardTitle>
                <CardDescription>Based on your location: Mumbai, MH</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {lawyers.map(lawyer => {
                        const avatar = getLawyerAvatar(lawyer.avatarId);
                        return (
                            <div key={lawyer.id} className="flex items-center gap-4">
                                <Avatar className="h-12 w-12">
                                    {avatar && (
                                        <AvatarImage src={avatar.imageUrl} alt={lawyer.name} data-ai-hint={avatar.imageHint} />
                                    )}
                                    <AvatarFallback>{lawyer.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                    <p className="font-semibold">{lawyer.name}</p>
                                    <p className="text-sm text-muted-foreground">{lawyer.specialty}</p>
                                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                        <Star className="h-4 w-4 fill-accent text-accent" /> {lawyer.rating}
                                    </div>
                                </div>
                                <Button variant="outline">Contact</Button>
                            </div>
                        )
                    })}
                </div>
            </CardContent>
        </Card>
      </div>
      <div className="lg:col-span-2">
        <Card className="h-full">
            <CardContent className="p-2 h-full">
                {mapImage && (
                    <div className="relative w-full h-full min-h-[400px] lg:min-h-0 rounded-md overflow-hidden">
                        <Image src={mapImage.imageUrl} alt="Map" fill className="object-cover" data-ai-hint={mapImage.imageHint} />
                        <div className="absolute top-4 left-4 bg-background/80 p-2 rounded-md">
                            <p className="font-semibold flex items-center gap-1"><MapPin className="h-4 w-4" /> Mumbai, MH</p>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
