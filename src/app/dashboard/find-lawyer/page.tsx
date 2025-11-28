"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, MapPin, Star, LoaderCircle } from "lucide-react";
import { Lawyer } from "@/lib/data";
import placeholderImages from "@/lib/placeholder-images.json";
import { useToast } from "@/hooks/use-toast";
import { useCollection, useFirestore, useMemoFirebase } from "@/firebase";
import { collection, query, where } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";


const mapImage = placeholderImages.placeholderImages.find(p => p.id === 'map-placeholder');

// Haversine distance function to calculate distance between two lat/lon points
const getDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371; // Radius of the earth in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // Distance in km
};


export default function FindLawyerPage() {
    const { toast } = useToast();
    const [location, setLocation] = useState("Mumbai, MH");
    const [loadingLocation, setLoadingLocation] = useState(false);
    const [displayedLawyers, setDisplayedLawyers] = useState<Lawyer[]>([]);
    const [searchTerm, setSearchTerm] = useState("");

    const firestore = useFirestore();

    const lawyersQuery = useMemoFirebase(
      () => (firestore ? collection(firestore, 'lawyers') : null),
      [firestore]
    );
    const { data: lawyers, isLoading: isLoadingLawyers } = useCollection<Lawyer>(lawyersQuery);


    useEffect(() => {
        if (lawyers) {
            filterLawyers(location, searchTerm);
        }
    }, [location, searchTerm, lawyers]);

    const filterLawyers = (currentLocation: string, term: string) => {
        if (!lawyers) return;
        
        const city = currentLocation.split(',')[0].trim();
        let filtered = lawyers.filter(lawyer => 
            lawyer.location.toLowerCase().includes(city.toLowerCase())
        );

        if (term) {
            filtered = filtered.filter(lawyer => 
                lawyer.name.toLowerCase().includes(term.toLowerCase()) ||
                lawyer.specialty.toLowerCase().includes(term.toLowerCase())
            );
        }
        
        setDisplayedLawyers(filtered);
    }


    const getLawyerAvatar = (avatarId: string) => {
        return placeholderImages.placeholderImages.find(p => p.id === avatarId);
    }

    const handleGetLocation = () => {
        if (!lawyers) {
             toast({
                variant: "destructive",
                title: "Lawyer data not loaded",
                description: "Please wait a moment for the lawyer directory to load."
            });
            return;
        }

        setLoadingLocation(true);
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const { latitude, longitude } = position.coords;

                    // Find the closest lawyer based on Haversine distance
                    let closestLawyer: Lawyer | null = null;
                    let minDistance = Infinity;

                    lawyers.forEach(lawyer => {
                        const distance = getDistance(latitude, longitude, lawyer.lat, lawyer.lon);
                        if (distance < minDistance) {
                            minDistance = distance;
                            closestLawyer = lawyer;
                        }
                    });
                    
                    if (closestLawyer) {
                        const newLocation = closestLawyer.location;
                        toast({
                            title: "Location Found!",
                            description: `Showing lawyers near ${newLocation}.`
                        });
                        setLocation(newLocation);
                    } else {
                         toast({
                            variant: "destructive",
                            title: "No lawyers found",
                            description: "We couldn't find any lawyers in our database."
                        });
                    }
                    
                    setLoadingLocation(false);
                },
                (error) => {
                    console.error("Geolocation error:", error);
                    toast({
                        variant: "destructive",
                        title: "Could not get location",
                        description: "Please ensure location services are enabled and try again."
                    });
                    setLoadingLocation(false);
                },
                { enableHighAccuracy: true }
            );
        } else {
            toast({
                variant: "destructive",
                title: "Geolocation not supported",
                description: "Your browser does not support geolocation."
            });
            setLoadingLocation(false);
        }
    };
    
    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        filterLawyers(location, searchTerm);
    }

  return (
    <div className="grid lg:grid-cols-3 gap-6 h-full">
      <div className="lg:col-span-1 flex flex-col gap-6">
        <form onSubmit={handleSearch} className="flex w-full items-center space-x-2">
            <Input 
                type="search" 
                placeholder="Enter specialty or name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Button type="submit" size="icon" aria-label="Search">
                <Search className="h-4 w-4" />
            </Button>
        </form>
         <Button onClick={handleGetLocation} disabled={loadingLocation || isLoadingLawyers}>
            {loadingLocation ? (
                <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
            ) : (
                <MapPin className="mr-2 h-4 w-4" />
            )}
            Use My Current Location
        </Button>
        <Card className="flex-1">
            <CardHeader>
                <CardTitle>Lawyers Near You</CardTitle>
                <CardDescription>Based on your location: {location}</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {isLoadingLawyers ? (
                        <div className="space-y-4">
                            <div className="flex items-center gap-4">
                                <Skeleton className="h-12 w-12 rounded-full" />
                                <div className="space-y-2 flex-1">
                                    <Skeleton className="h-4 w-3/4" />
                                    <Skeleton className="h-4 w-1/2" />
                                </div>
                            </div>
                             <div className="flex items-center gap-4">
                                <Skeleton className="h-12 w-12 rounded-full" />
                                <div className="space-y-2 flex-1">
                                    <Skeleton className="h-4 w-3/4" />
                                    <Skeleton className="h-4 w-1/2" />
                                </div>
                            </div>
                        </div>
                    ) : displayedLawyers.length > 0 ? displayedLawyers.map(lawyer => {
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
                                <Button variant="outline" asChild>
                                  <Link href={`/dashboard/contact/${lawyer.id}`}>Contact</Link>
                                </Button>
                            </div>
                        )
                    }) : (
                        <p className="text-sm text-muted-foreground text-center">No lawyers found for your current location or search term.</p>
                    )}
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
                            <p className="font-semibold flex items-center gap-1"><MapPin className="h-4 w-4" /> {location}</p>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
