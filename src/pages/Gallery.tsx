export default function Gallery() {
    return (
        <section className="min-h-screen text-center">
            <div className="min-h-screen flex flex-col md:flex-row flex-wrap gap-5 justify-center items-center">
                <img src="https://picsum.photos/200/200?random=1" alt="Photo" />
                <img src="https://picsum.photos/200/200?random=2" alt="Photo" />
                <img src="https://picsum.photos/200/200?random=3" alt="Photo" />
                <img src="https://picsum.photos/200/200?random=4" alt="Photo" />
                <img src="https://picsum.photos/200/200?random=5" alt="Photo" />
                <img src="https://picsum.photos/200/200?random=6" alt="Photo" />
                <img src="https://picsum.photos/200/200?random=7" alt="Photo" />
                <img src="https://picsum.photos/200/200?random=8" alt="Photo" />
                <img src="https://picsum.photos/200/200?random=9" alt="Photo" />
            </div>
        </section>
    );
}