import Link from "next/link";

export default function Card({ title, description, link }) {
  return (
    <div className="border border-gray-300 p-6 rounded-xl shadow hover:shadow-lg transition-all bg-white">
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="mb-4 text-sm">{description}</p>
      <Link href={link} className="text-red-600 font-semibold underline">
        Preberi več
      </Link>
    </div>
  );
}
