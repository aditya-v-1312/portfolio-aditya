export interface ProjectCardProps {
  title: string;
  description: string;
  imageUrl?: string;
  technologies: string[];
  link?: string;
}

export default function ProjectCard({
  title,
  description,
  imageUrl,
  technologies,
  link = '#',
}: ProjectCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {imageUrl && (
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-48 object-cover"
        />
      )}
      <div className="p-4">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">{title}</h3>
        <p className="text-gray-600 dark:text-gray-400 mb-3">{description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {technologies.map((t) => (
            <span key={t} className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs font-medium px-2 py-1 rounded-full">
              {t}
            </span>
          ))}
        </div>
        {link && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded transition-colors"
          >
            Visit Project
          </a>
        )}
      </div>
    </div>
  );
}