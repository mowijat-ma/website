import ArticlesArts from "@/components/sections/ArticlesArts";
import ArticlesCinemaArabe from "@/components/sections/ArticlesCinemaArabe";
import ArticlesCinemaMorrocan from "@/components/sections/ArticlesCinemaMorrocan";
import ArticlesCinemaWorld from "@/components/sections/ArticlesCinemaWorld";
import ArticlesCritic from "@/components/sections/ArticlesCritic";
import ArticlesInterviews from "@/components/sections/ArticlesInterviews";

export default function ArticlesPage() {
    return (
        <div>
            <div className="grid- sm:grid-cols-4 gap-8 p-8">
                <div className="bg-background p-8 rounded-lg flex flex-col gap-16">
                    <ArticlesCinemaMorrocan />
                    <ArticlesCinemaArabe />
                    <ArticlesCinemaWorld />
                    <ArticlesArts />
                    <ArticlesCritic />
                    <ArticlesInterviews />
                </div>
            </div>
        </div>
    )
}
