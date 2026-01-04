import { Card } from "@/components/ui/card";
import { Train, Plane, Bus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import phoneImg from "@/public/Contact/phone.png";

export const metadata = {
  title: "Contact | Vignan's Hackfest",
  description:
    "Connect with us at Vignan's Hackfest! Reach out for assistance, questions, or just to say hello. Find information on reaching Vignan Institute of Technology and Science, including travel options.",
  keywords: "contact, hackfest, vignan, reach us, get in touch",
  openGraph: {
    title: "Contact | Vignan's Hackfest",
    description:
      "Connect with us at Vignan's Hackfest! Reach out for assistance, questions, or just to say hello. Find information on reaching Vignan Institute of Technology and Science, including travel options.",
    url: "https://hackfest.vignanits.ac.in/contact",
    images:
      "https://res.cloudinary.com/dlsqbiwug/image/upload/v1736876616/Frame_463_zdbkgu.png",
    siteName: "Vignan's Hackfest - VGNT Hackathon",
    type: "website",
    locale: "en_US",
  },
};

export default function ContactSection() {
  return (
    <div className="w-full text-primary-white p-6 md:p-12 lg:p-20 md:py-16 pt-[32px] sm:pt-[48px]">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="flex items-start justify-between pb-8 md:pb-16">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h1 className="text-[42px] md:text-6xl lg:text-8xl font-black leading-tight">
                How can we
                <br />
                Help you?
              </h1>
              <div className="block md:hidden">
                <Image
                  src={phoneImg}
                  alt="phone"
                  height={100}
                  width={100}
                  className="hidden sm:block"
                />
              </div>
            </div>

            <p className="text-supporting-mediumGray xxs:text-lg md:text-xl font-medium max-w-lg md:max-w-xl lg:max-w-2xl xl:maw-w-3xl">
              Hacker Experience is what we prioritize! Have questions, need
              assistance, or just want to connect? Feel free to reach out!
            </p>
          </div>
          <div className="hidden md:block mx-auto">
            <Image
              src={phoneImg}
              alt="phone"
              className="md:w-[168px] lg:w-[200px] xl:w-[220px]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* <div className="space-y-2">
            <h2 className="text-3xl md:text-4xl font-black">Call Us</h2>
            <div className="flex flex-row gap-8 text-supporting-mediumGray font-medium">
              <div>
                <p>+91 98692 61132</p>
                <p className="text-base text-supporting-mediumGray font-medium">
                  Uttara Kamat
                </p>
              </div>
              <div>
                <p>+91 93196 74300</p>
                <p className="text-base text-supporting-mediumGray font-medium">
                  Akshay Behl
                </p>
              </div>
            </div>
          </div> */}

          <div className="space-y-2">
            <h2 className="text-3xl md:text-4xl font-black">Mail Us</h2>
            <div className="space-y-1 flex flex-col text-supporting-mediumGray font-medium">
              <Link target="_blank" href={"mailto:principal.vgnt@vignanits.ac.in"}>
                principal.vgnt@vignanits.ac.in
              </Link>
            </div>
          </div>

          <div className="space-y-2 col-span-2 md:col-span-1">
            <h2 className="text-3xl md:text-4xl font-black">Address</h2>
            <p className="text-base text-supporting-mediumGray font-medium">
              Vignan Institute of Technology and Science,
              <br /> Deshmukhi(V), Pochampally(M), Yadadri-Bhuvanagiri District, Telangana, 508284.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-3xl md:text-4xl xl:text-5xl font-black">
            Reaching VGNT
          </h2>
          <div className="aspect-video w-full rounded-3xl overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15234.339246193!2d78.7118433!3d17.3340325!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcba1619623e659%3A0xc66564619a9f2425!2sVignan%20Institute%20of%20Technology%20and%20Science!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:py-16 py-2">
            <Card className="bg-transparent border-none p-4 space-y-4">
              <div className="flex md:items-start items-center gap-6 md:flex-col flex-row">
                <Train className="size-12 text-red-500 bg-red-500/30 p-2 rounded-lg" />
                <h3 className="font-black text-2xl text-primary-white">
                  By Train
                </h3>
              </div>
              <p className="md:text-base text-base text-supporting-mediumGray font-medium">
                The campus is approximately{" "}
                <b className="text-primary-white">
                  25kms from Secunderabad Junction (SC)
                </b>{" "}
                and taxi/auto fare is around{" "}
                <b className="text-primary-white">₹500-₹700</b>.
              </p>
            </Card>

            <Card className="bg-transparent border-none p-4 space-y-4">
              <div className="flex md:items-start items-center gap-6 md:flex-col flex-row">
                <Plane className="size-12 text-red-500 bg-red-500/30 p-2 rounded-lg" />
                <h3 className="font-black text-2xl text-primary-white">
                  By Flight
                </h3>
              </div>
              <p className="md:text-base text-base text-supporting-mediumGray font-medium">
                The nearest is{" "}
                <b className="text-primary-white">
                  Rajiv Gandhi International Airport (HYD)
                </b>{" "}
                in Shamshabad, which is about <b className="text-primary-white">30km</b> from the campus.
              </p>
            </Card>

            <Card className="bg-transparent border-none p-4 space-y-4">
              <div className="flex md:items-start items-center gap-6 md:flex-col flex-row">
                <Bus className="size-12 text-red-500 bg-red-500/30 p-2 rounded-lg" />
                <h3 className="font-black text-2xl text-primary-white">
                  By Bus
                </h3>
              </div>
              <p className="md:text-base text-base text-supporting-mediumGray font-medium">
                TSRTC buses like{" "}
                <b className="text-primary-white">
                  205, 205K, and 277P
                </b>{" "}
                serve the area. The institute is located near Ramoji Film City on the Hyderbad-Srisailam Highway.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
