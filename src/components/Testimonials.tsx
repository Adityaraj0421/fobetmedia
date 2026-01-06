import { Heart } from "lucide-react";

export default function Testimonials() {
    const testimonials = [
        { id: 1, user: "alex_hormozi_fan", comment: "This is exactly what I needed. The automation is crazy! 🤯", time: "2h", likes: 24 },
        { id: 2, user: "sarah.content", comment: "Literally doubled my leads in a week.", time: "5h", likes: 12 },
        { id: 3, user: "jason_capital", comment: "Best agency in the game rn 🔥", time: "1d", likes: 156 },
    ];

    return (
        <section className="max-w-2xl mx-auto px-4 py-6">
            <h3 className="text-sm font-semibold mb-4 text-neutral-400">Comments</h3>
            <div className="space-y-4">
                {testimonials.map((t) => (
                    <div key={t.id} className="flex gap-3">
                        <div className="w-8 h-8 bg-neutral-800 rounded-full flex-shrink-0" />
                        <div className="flex-1">
                            <p className="text-sm">
                                <span className="font-semibold mr-2">{t.user}</span>
                                {t.comment}
                            </p>
                            <div className="flex gap-4 mt-1 text-xs text-neutral-500 font-medium">
                                <span>{t.time}</span>
                                <span>{t.likes} likes</span>
                                <span>Reply</span>
                            </div>
                        </div>
                        <div className="flex items-start pt-1">
                            <Heart className="w-4 h-4 text-neutral-500" />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
