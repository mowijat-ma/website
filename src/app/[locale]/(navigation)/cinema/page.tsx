import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import CinemaWorldPage from "./world/page";

export default function CinemaPage() {
    return (
        <div className="">
            <CinemaTabs />
        </div>
    )
}

function CinemaTabs() {
    return (
        <Tabs defaultValue="world" className="">
            <TabsList className="w-full bg-muted rounded-none">
                <TabsTrigger className="rounded-none [" value="world">سينما عالمية</TabsTrigger>
                <TabsTrigger className="rounded-none [" value="arabe">سينما عربية</TabsTrigger>
                <TabsTrigger className="rounded-none [" value="morrocan">سينما مغربية</TabsTrigger>
            </TabsList>
            <TabsContent value="world">
                <CinemaWorldPage />
            </TabsContent>
            <TabsContent value="arabe" />
            <TabsContent value="morrocan">
                <CinemaWorldPage />
            </TabsContent>
        </Tabs>
    )
}
