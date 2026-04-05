"use client";
import React from "react";
import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";

interface AllActivitiesMentorProps {
  mentor: any;
}

function AllActivitiesMentor({ mentor }: AllActivitiesMentorProps) {
  const data = mentor;
  return (
    <section className="bg-background py-16 lg:py-24">
      <Container className="flex flex-col items-center">
        <div className="text-center mb-12">
          <h2 className="text-neutral-1 font-bold text-3xl md:text-4xl lg:text-5xl mb-4">
            Siap Menjadi <span className="text-secondary-1">Mentor Garuda?</span>
          </h2>
          <p className="text-neutral-3 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Bergabunglah dalam barisan pendidik peradaban. Mari bersama mencetak generasi emas yang bertaqwa, berkarakter, dan berdaya saing.
          </p>
        </div>

        <div className="join-btn mx-auto w-auto">
          <ButtonLink
            to={data.link_join_program}
            caption={data.link_cta || "Daftar Mentor Sekarang"}
            backgroundColor={"bg-secondary-1"}
            textColor={"text-white"}
          >
            <svg
              width="24"
              height="25"
              viewBox="0 0 24 25"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="inline ml-2 transition-transform group-hover:translate-x-1"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M20.749 13.3037L3.24926 13.3037L3.24926 11.8037L20.749 11.8037L20.749 13.3037Z"
                fill="white"
              />
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M19.9994 11.8037C16.4718 11.8037 13.5894 14.9059 13.5894 18.2138L13.5894 18.9638L15.0894 18.9638L15.0894 18.2138C15.0894 15.7022 17.332 13.3037 19.9994 13.3037L20.7494 13.3037L20.7494 11.8037L19.9994 11.8037Z"
                fill="white"
              />
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M19.9994 13.3037C16.4718 13.3037 13.5894 10.2016 13.5894 6.89366L13.5894 6.14366L15.0894 6.14366L15.0894 6.89366C15.0894 9.40524 17.332 11.8037 19.9994 11.8037L20.7494 11.8037L20.7494 13.3037L19.9994 13.3037Z"
                fill="white"
              />
            </svg>
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

export default AllActivitiesMentor;
