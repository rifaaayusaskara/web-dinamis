export default function Profile() {
    return (
        <div className="min-h-screen">
            {/* <h1 className="pl-2 mb-5 mt-10 text-center ">Profile Perusahaan</h1>
            <div className="bg-[url(https://www.goldenenergymines.com/wp-content/uploads/revamp-2025/about-gems.png)] w-full h-100 bg-center pl-2 pr-2 flex flex-col justify-center">
                <h2 className="font-extrabold text-5xl text-white">Tentang GEMS</h2>
                <p className="text-white w-[40%] mt-3 text-2xl">GEMS (Golden Energy Mines) adalah perusahaan yang berfokus pada pertambangan dan sumber daya energi, serta berkomitmen terhadap operasional yang berkelanjutan dan efisien.</p>
            </div> */}
            <div className="bg-blue-600 w-full h-[300px] flex justify-between items-center p-10">
                <h1 className="text-white w-[50%]">“Kesuksesan ialah Hak setiap Anak Bangsa”</h1>
                <p className="text-white w-[50%]">Sudah banyak artikel yang membahas kesenjangan skill yang dimiliki anak muda Indonesia, namun solusi pendidikan non-formal yang ditawarkan saat ini sangat mahal sehingga tidak dapat diakses oleh sebagian besar anak muda di Indonesia dengan latar belakang ekonomi menengah ke bawah. Pada akhirnya kesempatan untuk memiliki karir dan pendapatan yang layak hanya dimiliki oleh orang-orang dari kalangan tertentu saja atau bahkan ke tenaga kerja asing.</p>
            </div>

            <div className="bg-white w-full h-[300px] gap-10 flex flex-col text-center justify-center items-center p-10">
                <h1 className="text-black font-bold">Misi Kami</h1>
                <p className="text-black w-[70% ] ">“Meningkatkan akses pendidikan yang berkualitas kepada generasi Muda Indonesia terlepas dari latar belakang sosial dan ekonomi, sehingga mereka memiliki masa depan yang lebih baik.”</p>
            </div>
        </div>
    );
}