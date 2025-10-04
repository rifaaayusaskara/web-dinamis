export default function ContactUs() {
    return (

        <section className="min-h-screen flex flex-col justify-center items-center">
            <div className="md:w-[40%]">
                <div className="text-center">
                    <h2>Contact Us</h2>
                    <h2>Any question or remarks? Just write  us a message</h2>
                </div>

                <div className="flex gap-5 justify-between">
                    <div>
                        <label className="block mb-2 text-sm font-medium text-gray-900 text-black">Your name</label>
                        <input type="text" id="first_name" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="John" required />
                    </div>

                    <div>
                        <label className="block mb-2 text-sm font-medium text-gray-900 text-black">Your Email</label>
                        <input type="text" id="first_name" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Email" required />
                    </div>
                </div>

                <div className="bg-blue-400 mt-10 rounded-lg p-5 text-center text-white">
                    Submit
                </div>
            </div>
        </section>

    )
}