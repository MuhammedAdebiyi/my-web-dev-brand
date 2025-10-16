import Link from "next/link";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "@/components/ui/menubar";

export default function NavbarLinks() {
  return (
    <Menubar>
      {/* Solutions Menu */}
      <MenubarMenu>
        <MenubarTrigger>Solutions</MenubarTrigger>
        <MenubarContent>
          <MenubarItem asChild>
            <Link href="/solutions/websites">Websites & Landings</Link>
          </MenubarItem>
          <MenubarItem asChild>
            <Link href="/solutions/product-design">Product Design</Link>
          </MenubarItem>
          <MenubarItem asChild>
            <Link href="/solutions/custom-software">Custom Software</Link>
          </MenubarItem>
          <MenubarItem asChild>
            <Link href="/solutions/process-automation">Process Automation</Link>
          </MenubarItem>
          <MenubarItem asChild>
            <Link href="/solutions/web-apps">Web Apps</Link>
          </MenubarItem>
          <MenubarItem asChild>
            <Link href="/solutions/it-consulting">IT Consulting</Link>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>

      {/* Blog Menu */}
      <MenubarMenu>
        <MenubarTrigger>Blog</MenubarTrigger>
        <MenubarContent>
          <MenubarItem asChild>
            <Link href="/blog">Blog Home</Link>
          </MenubarItem>
          {/* Add more blog links here */}
        </MenubarContent>
      </MenubarMenu>

      {/* Contact Menu */}
      <MenubarMenu>
        <MenubarTrigger>Contact</MenubarTrigger>
        <MenubarContent>
          <MenubarItem asChild>
            <Link href="/contact">Contact Us</Link>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}
