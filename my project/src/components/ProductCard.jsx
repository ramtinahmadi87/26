
function ProductCard() {
    return (<>
        <div className="relative mt-20 m-auto w-[1400px] min-w-5xl max-h-screen flex flex-col md:flex-row items-center justify-between px-8 py-10 overflow-hidden">
            <div className="relative w-auto hover:border-dashed hover:border-[2px] hover:rounded-2xl   hover:bg-orenge2 hover:border-orenge3  p-1 flex flex-col md:flex-row items-center justify-between  overflow-hidden">
                <svg className="mr-20 mt-0 flex justify-center items-center ml-3 " width="30" height="30" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 0L20.5595 0.00768842C31.3412 0.304326 40 9.14712 40 20C40 31.02 31.04 40 20 40C8.98 40 0 31.02 0 20C0 8.96 8.98 0 20 0ZM23.96 12C23.36 11.4 22.42 11.4 21.84 12L14.86 18.94C14.58 19.22 14.42 19.6 14.42 20C14.42 20.4 14.58 20.78 14.86 21.06L21.84 28C22.12 28.3 22.5 28.44 22.88 28.44C23.28 28.44 23.66 28.3 23.96 28C24.54 27.4 24.54 26.46 23.94 25.88L18.04 20L23.94 14.12C24.54 13.54 24.54 12.58 23.96 12Z" fill="#F7763D" />
                </svg>

                <p className="mr-2 text-right font-extrabold text-3xl ">غذا و لوازم سگ</p>
                <img className="m-auto mt-0 w-20 " src="./data/dog.png" alt="" />
            </div>



            <div className="bg-blue3 rounded-2xl h-22 relative flex flex-col md:flex-row items-center justify-between  overflow-hidden">
                <svg className="mr-20 mt-0 flex justify-center items-center ml-3" width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 0L20.5595 0.00768842C31.3412 0.304326 40 9.14712 40 20C40 31.02 31.04 40 20 40C8.98 40 0 31.02 0 20C0 8.96 8.98 0 20 0ZM23.96 12C23.36 11.4 22.42 11.4 21.84 12L14.86 18.94C14.58 19.22 14.42 19.6 14.42 20C14.42 20.4 14.58 20.78 14.86 21.06L21.84 28C22.12 28.3 22.5 28.44 22.88 28.44C23.28 28.44 23.66 28.3 23.96 28C24.54 27.4 24.54 26.46 23.94 25.88L18.04 20L23.94 14.12C24.54 13.54 24.54 12.58 23.96 12Z" fill="#519BC2" />
                </svg>
                <p className="mr-2 text-right font-extrabold text-3xl">غذا و لوازم گربه</p>
                <img className="m-auto mt-0 w-20" src="./data/cat.png" alt="" />
            </div>

            <div className="relative bg-bule4 rounded-2xl h-22 flex flex-col md:flex-row items-center justify-between  overflow-hidden">
                <svg className="mr-20 mt-0 flex justify-center items-center ml-3" width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 0L20.5595 0.00768842C31.3412 0.304326 40 9.14712 40 20C40 31.02 31.04 40 20 40C8.98 40 0 31.02 0 20C0 8.96 8.98 0 20 0ZM23.96 12C23.36 11.4 22.42 11.4 21.84 12L14.86 18.94C14.58 19.22 14.42 19.6 14.42 20C14.42 20.4 14.58 20.78 14.86 21.06L21.84 28C22.12 28.3 22.5 28.44 22.88 28.44C23.28 28.44 23.66 28.3 23.96 28C24.54 27.4 24.54 26.46 23.94 25.88L18.04 20L23.94 14.12C24.54 13.54 24.54 12.58 23.96 12Z" fill="#5124C4" />
                </svg>
                <p className="mr-2 text-right font-extrabold text-3xl">غذا ماهی</p>
                <img className="m-auto mt-0 w-20 " src="./data/fish.png" alt="" />

            </div>
        </div>

        <div className="flex justify-between">
            <p className="text-orenge1 text-3xl font-extrabold ml-20 mt-20">مشاهده همه</p>

            <p className="text-right font-extrabold text-3xl mr-20 mt-20">جدیدترین محصولات</p>
        </div>

        <div className="flex justify-between w-[1400px] m-auto mt-20">
            <div className="w-72 items-center border-dashed border-[2px] border-gray2 rounded-xl">
                <img className="m-auto" src="./data/catFood.png" alt="" />
                <p className="flex text-right w-60 m-auto mr-12 justify-center items-center">مولتی ویتامین گربه Nulo (۴) کیلوکرم</p>
                <div className="flex justify-between w-56 m-auto p-2">
                    <p className="text-green1 text-lg font-bold">۴۳۷/۰۰۰</p>
                    <p className="text-right text-green1 text-lg font-extrabold ">: قیمت</p>
                </div>
                <button className="bg-green2 flex pt-1 pb-1 pl-2 pr-2 rounded-lg m-auto mt-5 mb-5 w-52 h-10"><p className="m-auto mr-2 text-lg text-white">افزودن به سبد خرید</p><svg className="w-6 h-6 m-auto" width="27" height="26" viewBox="0 0 27 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M19.1814 0.164551C23.5071 0.164551 26.4135 3.20097 26.4135 7.71982V18.2507C26.4135 22.7695 23.5071 25.806 19.1814 25.806H8.00417C3.67852 25.806 0.772095 22.7695 0.772095 18.2507V7.71982C0.772095 3.20097 3.67852 0.164551 8.00417 0.164551H19.1814ZM19.1814 1.95349H8.00417C4.69821 1.95349 2.56103 4.21589 2.56103 7.71982V18.2507C2.56103 21.7546 4.69821 24.017 8.00417 24.017H19.1814C22.4886 24.017 24.6246 21.7546 24.6246 18.2507V7.71982C24.6246 4.21589 22.4886 1.95349 19.1814 1.95349ZM13.5928 7.71064C14.0865 7.71064 14.4873 8.11136 14.4873 8.60511V12.0789L17.9656 12.0791C18.4593 12.0791 18.86 12.4798 18.86 12.9736C18.86 13.4673 18.4593 13.868 17.9656 13.868L14.4873 13.8678V17.3435C14.4873 17.8372 14.0865 18.2379 13.5928 18.2379C13.0991 18.2379 12.6983 17.8372 12.6983 17.3435V13.8678L9.22005 13.868C8.72511 13.868 8.32558 13.4673 8.32558 12.9736C8.32558 12.4798 8.72511 12.0791 9.22005 12.0791L12.6983 12.0789V8.60511C12.6983 8.11136 13.0991 7.71064 13.5928 7.71064Z" fill="white" />
                </svg>
                </button>

            </div>
            <div className="w-72 flex-col flex border-dashed border-[2px] border-gray2 rounded-xl">
                <img className="m-auto" src="./data/dogfood1.png" alt="" />
                <p className="flex text-right w-52 m-auto mr-12 justify-center items-center">غذای سگ Science diet (۳ کیلوگرم)</p>
                <div className="flex justify-between w-56 m-auto p-2">
                    <p className="text-green1 text-lg font-bold">۴۳۷/۰۰۰</p>
                    <p className="text-right text-green1 text-lg font-extrabold">: قیمت</p>
                </div>
                <button className="bg-green2 flex pt-1 pb-1 pl-2 pr-2 rounded-lg m-auto mt-5 mb-5 w-52 h-10"><p className="m-auto mr-2 text-lg text-white ">افزودن به سبد خرید</p><svg className="w-6 h-6 m-auto" width="27" height="26" viewBox="0 0 27 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M19.1814 0.164551C23.5071 0.164551 26.4135 3.20097 26.4135 7.71982V18.2507C26.4135 22.7695 23.5071 25.806 19.1814 25.806H8.00417C3.67852 25.806 0.772095 22.7695 0.772095 18.2507V7.71982C0.772095 3.20097 3.67852 0.164551 8.00417 0.164551H19.1814ZM19.1814 1.95349H8.00417C4.69821 1.95349 2.56103 4.21589 2.56103 7.71982V18.2507C2.56103 21.7546 4.69821 24.017 8.00417 24.017H19.1814C22.4886 24.017 24.6246 21.7546 24.6246 18.2507V7.71982C24.6246 4.21589 22.4886 1.95349 19.1814 1.95349ZM13.5928 7.71064C14.0865 7.71064 14.4873 8.11136 14.4873 8.60511V12.0789L17.9656 12.0791C18.4593 12.0791 18.86 12.4798 18.86 12.9736C18.86 13.4673 18.4593 13.868 17.9656 13.868L14.4873 13.8678V17.3435C14.4873 17.8372 14.0865 18.2379 13.5928 18.2379C13.0991 18.2379 12.6983 17.8372 12.6983 17.3435V13.8678L9.22005 13.868C8.72511 13.868 8.32558 13.4673 8.32558 12.9736C8.32558 12.4798 8.72511 12.0791 9.22005 12.0791L12.6983 12.0789V8.60511C12.6983 8.11136 13.0991 7.71064 13.5928 7.71064Z" fill="white" />
                </svg>
                </button>

            </div>
            <div className="w-72 flex-col flex border-dashed border-[2px] border-gray2 rounded-xl hover:border-dashed hover:border-[2px] hover:rounded-2xl   hover:bg-orenge2 hover:border-orenge3 ">
                <img className="m-auto" src="./data/catfood2.png" alt="" />
                <p className="flex text-right w-52 m-auto mr-12 justify-center items-center">غذای گربه Kitzy پریمیوم (۲ کیلوگرم)</p>
                <div className="flex justify-between w-56 m-auto p-2">
                    <p className="text-green1 text-lg font-bold">۴۳۷/۰۰۰</p>
                    <p className="text-right text-green1 text-lg font-extrabold">: قیمت</p>
                </div>
                <button className="bg-green2 flex pt-1 pb-1 pl-2 pr-2 rounded-lg m-auto mt-5 mb-5 w-52 h-10 hover:bg-orenge3"><p className="m-auto mr-2 text-lg text-white ">افزودن به سبد خرید</p><svg className="w-6 h-6 m-auto" width="27" height="26" viewBox="0 0 27 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M19.1814 0.164551C23.5071 0.164551 26.4135 3.20097 26.4135 7.71982V18.2507C26.4135 22.7695 23.5071 25.806 19.1814 25.806H8.00417C3.67852 25.806 0.772095 22.7695 0.772095 18.2507V7.71982C0.772095 3.20097 3.67852 0.164551 8.00417 0.164551H19.1814ZM19.1814 1.95349H8.00417C4.69821 1.95349 2.56103 4.21589 2.56103 7.71982V18.2507C2.56103 21.7546 4.69821 24.017 8.00417 24.017H19.1814C22.4886 24.017 24.6246 21.7546 24.6246 18.2507V7.71982C24.6246 4.21589 22.4886 1.95349 19.1814 1.95349ZM13.5928 7.71064C14.0865 7.71064 14.4873 8.11136 14.4873 8.60511V12.0789L17.9656 12.0791C18.4593 12.0791 18.86 12.4798 18.86 12.9736C18.86 13.4673 18.4593 13.868 17.9656 13.868L14.4873 13.8678V17.3435C14.4873 17.8372 14.0865 18.2379 13.5928 18.2379C13.0991 18.2379 12.6983 17.8372 12.6983 17.3435V13.8678L9.22005 13.868C8.72511 13.868 8.32558 13.4673 8.32558 12.9736C8.32558 12.4798 8.72511 12.0791 9.22005 12.0791L12.6983 12.0789V8.60511C12.6983 8.11136 13.0991 7.71064 13.5928 7.71064Z" fill="white" />
                </svg>
                </button>

            </div>
            <div className="w-72 flex-col flex border-dashed border-[2px] border-gray2 rounded-xl">
                <img className="m-auto" src="./data/dogfood.png" alt="" />
                <p className="flex text-right w-52 m-auto mr-12 justify-center items-center">غذای گربه مفید پریمیوم (۴ کیلوگرم)</p>
                <div className="flex justify-between w-56 m-auto p-2">
                    <p className="text-green1 text-lg font-bold">۴۳۷/۰۰۰</p>
                    <p className="text-right text-green1 text-lg font-extrabold">: قیمت</p>
                </div>
                <button className="bg-green2 flex pt-1 pb-1 pl-2 pr-2 rounded-lg m-auto mt-5 mb-5 w-52 h-10"><p className="m-auto mr-2 text-lg text-white">افزودن به سبد خرید</p><svg className="w-6 h-6 m-auto" width="27" height="26" viewBox="0 0 27 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M19.1814 0.164551C23.5071 0.164551 26.4135 3.20097 26.4135 7.71982V18.2507C26.4135 22.7695 23.5071 25.806 19.1814 25.806H8.00417C3.67852 25.806 0.772095 22.7695 0.772095 18.2507V7.71982C0.772095 3.20097 3.67852 0.164551 8.00417 0.164551H19.1814ZM19.1814 1.95349H8.00417C4.69821 1.95349 2.56103 4.21589 2.56103 7.71982V18.2507C2.56103 21.7546 4.69821 24.017 8.00417 24.017H19.1814C22.4886 24.017 24.6246 21.7546 24.6246 18.2507V7.71982C24.6246 4.21589 22.4886 1.95349 19.1814 1.95349ZM13.5928 7.71064C14.0865 7.71064 14.4873 8.11136 14.4873 8.60511V12.0789L17.9656 12.0791C18.4593 12.0791 18.86 12.4798 18.86 12.9736C18.86 13.4673 18.4593 13.868 17.9656 13.868L14.4873 13.8678V17.3435C14.4873 17.8372 14.0865 18.2379 13.5928 18.2379C13.0991 18.2379 12.6983 17.8372 12.6983 17.3435V13.8678L9.22005 13.868C8.72511 13.868 8.32558 13.4673 8.32558 12.9736C8.32558 12.4798 8.72511 12.0791 9.22005 12.0791L12.6983 12.0789V8.60511C12.6983 8.11136 13.0991 7.71064 13.5928 7.71064Z" fill="white" />
                </svg>
                </button>

            </div>

        </div>


    </>)
}

export default ProductCard