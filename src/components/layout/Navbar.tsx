"use client";
import React, { useState } from "react";
import Button from "@/components/ui/Button";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  function dropNavbar() {
    setIsOpen(!isOpen);
  }

  return (
    <>
      <nav className="flex justify-center bg-slate-600 sticky top-0 z-50">
        <div className="sm:w-10/12 w-10/12 lg:w-nav lg:py-4 sm:px-8 sm:py-12 px-8 py-8 justify-around gap-56 lg:gap-0 shadow-lg bg-neutral-white rounded-full absolute mt-5 flex items-center lg:flex-wrap lg:justify-around z-50">
          <div className=" lg:w-logo-msim w-[192px] flex lg:-ml-44">
            <Link href="/">
              <Image
                className=" absolute lg:ml-0 lg:-mt-7 -mt-5 sm:-mt-7 sm:-ml-44 -ml-12"
                src="/images/logo placeholder.png"
                alt="Logo"
                width={176}
                height={55}
                priority={true}
                style={{ objectFit: "contain", height: "auto" }}
              />
            </Link>
          </div>
          <div className="lg:flex items-center gap-10 -mr-40 md:hidden hidden">
            <Link className="text-neutral-2 hover:text-neutral-1" href="/aboutus">
              About us
            </Link>
            <div className="flex down gap-2 Our-program relative group">
              <Link
                className="text-neutral-2 flex gap-2 cursor-pointer"
                href="#"
              >
                <p>Our Program</p>
                <div className=" arrow duration-500">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="25"
                    height="24"
                    viewBox="0 0 25 24"
                    fill="none"
                  >
                    <path fillRule="evenodd" clipRule="evenodd" d="M11.4997 20.7496L11.4997 3.24987L12.9997 3.24987L12.9997 20.7496L11.4997 20.7496Z" fill="#64748b" />
                    <path fillRule="evenodd" clipRule="evenodd" d="M12.9997 19.9999C12.9997 16.4723 9.89755 13.5898 6.58965 13.5898H5.83965V15.0898H6.58965C9.10123 15.0898 11.4997 17.3325 11.4997 19.9999V20.7499H12.9997V19.9999Z" fill="#64748b" />
                    <path fillRule="evenodd" clipRule="evenodd" d="M11.4997 19.9999C11.4997 16.4723 14.6018 13.5898 17.9097 13.5898H18.6597V15.0898H17.9097C15.3982 15.0898 12.9997 17.3325 12.9997 19.9999V20.7499H11.4997V19.9999Z" fill="#64748b" />
                  </svg>
                </div>
              </Link>
              {/* ini adalah menu dropdown */}
              <div className="absolute drop bg-neutral-white w-44 z-50 transform origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-300 top-full pt-4">
                <div className=" w-full flex justify-center items-center h-1/5 "></div>
                <div className=" w-full flex -mt-2 justify-center items-center h-14 border-gray-400 border-t">
                  <Link
                    className="text-neutral-2 hover:text-neutral-1"
                    href="/ourprogram/talent"
                  >
                    <p>Talents Academy</p>
                  </Link>
                </div>
                <div className=" w-full h-14 flex justify-center items-center border-gray-400 border-t">
                  <Link
                    className="text-neutral-2 hover:text-neutral-1"
                    href="/ourprogram/mentor"
                  >
                    <p>Mentor Academy</p>
                  </Link>
                </div>
                <div className=" w-full flex -mt-1 justify-center items-center h-14 border-gray-400 border-t">
                  <Link
                    className="text-neutral-2 hover:text-neutral-1"
                    href="/ourprogram/parents"
                  >
                    <p>Parents Academy</p>
                  </Link>
                </div>
              </div>
              {/* end dropdown */}
            </div>

            <Link className="text-neutral-2 hover:text-neutral-1" href="/article">
              Article
            </Link>
            <Button onClick={() => router.push("/contactus")}>
              <div className="flex gap-2">
                <p className="font-bold text-neutral-white">Contact Us</p>
                <svg
                  className="text-neutral-white"
                  xmlns="http://www.w3.org/2000/svg"
                  width="25"
                  height="24"
                  viewBox="0 0 25 24"
                  fill="none"
                >
                  <path fillRule="evenodd" clipRule="evenodd" d="M20.999 12.75L3.49926 12.75L3.49926 11.25L20.999 11.25L20.999 12.75Z" fill="white" />
                  <path fillRule="evenodd" clipRule="evenodd" d="M20.2494 11.25C16.7218 11.25 13.8394 14.3521 13.8394 17.66L13.8394 18.41L15.3394 18.41L15.3394 17.66C15.3394 15.1485 17.582 12.75 20.2494 12.75L20.9994 12.75L20.9994 11.25L20.2494 11.25Z" fill="white" />
                  <path fillRule="evenodd" clipRule="evenodd" d="M20.2494 12.75C16.7218 12.75 13.8394 9.64786 13.8394 6.33995L13.8394 5.58995L15.3394 5.58995L15.3394 6.33995C15.3394 8.85153 17.582 11.25 20.2494 11.25L20.9994 11.25L20.9994 12.75L20.2494 12.75Z" fill="white" />
                </svg>
              </div>
            </Button>
          </div>
          <button
            onClick={dropNavbar}
            className="flex justify-around bg-primary-1 px-1 py-1 rounded-md absolute ml-60 sm:-mr-40 hover:bg-primary-2 lg:hidden"
          >
            <Image
              id="hamburger"
              className={`sm:w-14 w-8 ${isOpen ? "hidden" : "block"}`}
              src="/images/Hamburger Icon.png"
              alt="menu"
              width={56}
              height={56}
              style={{ height: "auto" }}
            />
            <Image
              id="icon"
              className={`sm:w-14 w-8 ${isOpen ? "block" : "hidden"}`}
              src="/images/mascot-icons/Close Square.svg"
              alt="close"
              width={56}
              height={56}
              style={{ height: "auto" }}
            />
          </button>
        </div>
        
        {/* Mobile Dropdown */}
        <div
          id="drop"
          className={`block duration-500 origin-top absolute bg-white mt-16 rounded-lg padding pt-20 items-center gap-10 w-10/12 lg:hidden z-20 ${isOpen ? "scale-y-100" : "scale-y-0"}`}
        >
          <div className=" drop-down flex flex-col px-16 -mt-10 gap-4 -ml-10">
            <Link
              className="text-neutral-2 hover:text-neutral-1 flex items-center gap-3"
              href="/aboutus"
            >
              <p className="text-lg lg:text-xl">About Us</p>
            </Link>
            <Link
              className=" text-neutral-2 flex items-center gap-3"
              href="#"
            >
              <p className="text-lg lg:text-xl">Our Program</p>
            </Link>
            <Link
              className=" text-neutral-2 hover:text-neutral-1 flex items-center gap-3 ml-4"
              href="/ourprogram/talent"
            >
              <p className="text-lg lg:text-xl">- Talents Academy</p>
            </Link>

            <Link
              className=" text-neutral-2 hover:text-neutral-1 flex items-center gap-3 ml-4"
              href="/ourprogram/mentor"
            >
              <p className="text-lg lg:text-xl">- Mentor Academy</p>
            </Link>

            <Link
              className=" text-neutral-2 hover:text-neutral-1 flex items-center gap-3 ml-4"
              href="/ourprogram/parents"
            >
              <p className="text-lg lg:text-xl">- Parents Academy</p>
            </Link>

            <Link className="text-neutral-2 hover:text-neutral-1" href="/article">
              <p className="text-lg lg:text-xl">Article</p>
            </Link>

            <div className="w-full">
              <Button onClick={() => router.push("/contactus")}>
                <div className="flex gap-2">
                  <p className="font-bold text-neutral-white text-lg">Contact Us</p>
                  <svg className="text-neutral-white" xmlns="http://www.w3.org/2000/svg" width="25" height="24" viewBox="0 0 25 24" fill="none">
                    <path fillRule="evenodd" clipRule="evenodd" d="M20.999 12.75L3.49926 12.75L3.49926 11.25L20.999 11.25L20.999 12.75Z" fill="white" />
                    <path fillRule="evenodd" clipRule="evenodd" d="M20.2494 11.25C16.7218 11.25 13.8394 14.3521 13.8394 17.66L13.8394 18.41L15.3394 18.41L15.3394 17.66C15.3394 15.1485 17.582 12.75 20.2494 12.75L20.9994 12.75L20.9994 11.25L20.2494 11.25Z" fill="white" />
                    <path fillRule="evenodd" clipRule="evenodd" d="M20.2494 12.75C16.7218 12.75 13.8394 9.64786 13.8394 6.33995L13.8394 5.58995L15.3394 5.58995L15.3394 6.33995C15.3394 8.85153 17.582 11.25 20.2494 11.25L20.9994 11.25L20.9994 12.75L20.2494 12.75Z" fill="white" />
                  </svg>
                </div>
              </Button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
export default Navbar;
