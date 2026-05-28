import { school } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-gray-950 py-12">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <p className="text-gray-400">© ၁၉၉၃ - ၂၀၂၆ {school.name}</p>
        <p className="mt-3 text-xs text-gray-500">All Rights Reserved</p>
      </div>
    </footer>
  );
}
