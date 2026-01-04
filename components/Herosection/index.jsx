import Image from "next/image";
import linkedIn from "@/public/FooterLogo/linkedin.svg";
import instagram from "@/public/FooterLogo/instagram.svg";
import twitter from "@/public/FooterLogo/twitter.svg";
import discord from "@/public/FooterLogo/discord.svg";
import HB4Logo from "@/public/vignan_hackfest_logo.png"
import vignanLogo from "@/public/HomePageLogo/vignan_logo.png";
import aidxLogo from "@/public/HomePageLogo/aidx_logo.png";
import codingAsset from "@/public/HomePageLogo/coding_asset.png";
import networkingAsset from "@/public/HomePageLogo/networking_asset.png";
import winningAsset from "@/public/HomePageLogo/winning_asset.png";
import communityAsset from "@/public/HomePageLogo/community_asset.png";
import Link from "next/link";

const HeroSection = () => {
  return (
    <div className="relative min-h-[95vh] w-full flex flex-col items-center justify-center overflow-hidden pt-10">
      {/* Background Decorative Blurs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-7xl">
        <div className="absolute top-0 left-0 w-80 h-80 bg-purple-600/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-600/10 blur-[120px] rounded-full animate-pulse delay-700" />
      </div>

      {/* Premium Student Illustrations - Repositioned to edges */}
      {/* Top Left: Group Coding */}
      <div className="absolute top-12 left-8 lg:left-16 opacity-80 animate-pulse delay-700 pointer-events-none transition-all duration-1000 group">
        <div className="relative">
          <Image src={codingAsset} alt="Students Coding" width={220} height={220} className="object-contain md:w-[260px] lg:w-[320px] drop-shadow-[0_0_20px_rgba(124,58,237,0.2)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-40" />
        </div>
        <p className="text-purple-400 font-black text-center mt-4 text-xs tracking-[0.5em] uppercase border-t border-purple-500/20 pt-2 bg-gradient-to-r from-transparent via-purple-500/10 to-transparent">Coding</p>
      </div>

      {/* Bottom Left: Networking */}
      <div className="absolute bottom-16 left-8 lg:left-16 opacity-80 animate-bounce pointer-events-none transition-all duration-1000" style={{ animationDuration: '6s' }}>
        <div className="relative">
          <Image src={networkingAsset} alt="Students Networking" width={240} height={240} className="object-contain md:w-[280px] lg:w-[340px] drop-shadow-[0_0_20px_rgba(79,70,229,0.2)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-transparent to-transparent opacity-40" />
        </div>
        <p className="text-indigo-400 font-black text-center mt-4 text-xs tracking-[0.5em] uppercase border-t border-indigo-500/20 pt-2 bg-gradient-to-r from-transparent via-indigo-500/10 to-transparent">Networking</p>
      </div>

      {/* Top Right: Winning */}
      <div className="absolute top-16 right-8 lg:right-16 opacity-80 animate-pulse pointer-events-none transition-all duration-1000">
        <div className="relative">
          <Image src={winningAsset} alt="Students Winning" width={220} height={220} className="object-contain md:w-[260px] lg:w-[320px] drop-shadow-[0_0_20px_rgba(234,179,8,0.2)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-40" />
        </div>
        <p className="text-yellow-500 font-black text-center mt-4 text-xs tracking-[0.5em] uppercase border-t border-yellow-500/20 pt-2 bg-gradient-to-r from-transparent via-yellow-500/10 to-transparent">Winning</p>
      </div>

      {/* Bottom Right: Community */}
      <div className="absolute bottom-20 right-8 lg:right-16 opacity-80 animate-bounce pointer-events-none transition-all duration-1000" style={{ animationDuration: '7s' }}>
        <div className="relative">
          <Image src={communityAsset} alt="Student Community" width={210} height={210} className="object-contain md:w-[250px] lg:w-[310px] drop-shadow-[0_0_20px_rgba(139,92,246,0.2)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-transparent to-transparent opacity-40" />
        </div>
        <p className="text-purple-400 font-black text-center mt-4 text-xs tracking-[0.5em] uppercase border-t border-purple-500/20 pt-2 bg-gradient-to-r from-transparent via-purple-500/10 to-transparent">Community</p>
      </div>

      <div className="z-10 flex flex-col items-center text-center px-4 w-full">
        {/* Main Event Logo */}
        <div className="relative group mb-12">
          <div className="absolute inset-0 bg-purple-500/5 blur-[80px] rounded-full scale-150 group-hover:bg-purple-500/10 transition-colors" />
          <Image
            src={HB4Logo}
            alt="Vignan's Hackfest"
            className="relative w-[300px] md:w-[550px] lg:w-[720px] transition-transform duration-700 group-hover:scale-105"
            priority
          />
        </div>

        {/* Action Buttons & Socials */}
        <div className="flex flex-col items-center gap-12 w-full">
          <div className="flex justify-center gap-10 py-5 px-10 bg-white/5 border border-white/10 rounded-full backdrop-blur-xl shadow-2xl hover:border-white/20 transition-all">
            <Link href="https://www.linkedin.com/company/bitbyte-tpc">
              <Image src={linkedIn} alt="LinkedIn" className="w-8 h-8 hover:scale-125 transition-transform cursor-pointer opacity-80 hover:opacity-100" />
            </Link>
            <Link href="https://www.instagram.com/hackbyte.tpc">
              <Image src={instagram} alt="Instagram" className="w-8 h-8 hover:scale-125 transition-transform cursor-pointer opacity-80 hover:opacity-100" />
            </Link>
            <Link href="https://x.com/HackbyteTPC">
              <Image src={twitter} alt="Twitter" className="w-8 h-8 hover:scale-125 transition-transform cursor-pointer opacity-80 hover:opacity-100" />
            </Link>
            <Link href="https://discord.gg/6RDuTPnAME">
              <Image src={discord} alt="Discord" className="w-8 h-8 hover:scale-125 transition-transform cursor-pointer opacity-80 hover:opacity-100" />
            </Link>
          </div>

          {/* Organized By - Premium Glass Card */}
          <div className="flex flex-col items-center gap-8 py-10 px-12 md:px-24 bg-white/[0.02] border border-white/10 rounded-[4rem] backdrop-blur-2xl shadow-inner relative overflow-hidden group/card shadow-[0_0_80px_rgba(0,0,0,0.5)]">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />
            <span className="text-[10px] md:text-xs font-black text-purple-400 uppercase tracking-[0.6em] animate-pulse">In Association With</span>
            <div className="flex flex-col md:flex-row items-center gap-10 md:gap-20">
              <Image
                src={aidxLogo}
                alt="AID.X Logo"
                className="w-48 md:w-64 lg:w-72 h-auto grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-700 hover:scale-105"
              />
              <div className="h-px w-40 md:h-16 md:w-px bg-white/10" />
              <Image
                src={vignanLogo}
                alt="Vignan Logo"
                className="w-60 md:w-80 lg:w-96 h-auto grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-700 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
