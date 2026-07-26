export default function Contact() {
  return (
    <div className="space-y-8 max-w-2xl">
      <h2 className="text-4xl font-bold">Let's Connect</h2>

      <p className="text-lg">
        Whether it's data science, AI, software development, or an interesting
        collaboration, I'd be happy to connect.
      </p>

      <div className="space-y-4 text-lg">
        <div>
          <p className="font-bold">Email</p>

          <a
            href="mailto:aditya.vijay1312@gmail.com"
            className="text-blue-600 hover:underline"
          >
            aditya.vijay1312@gmail.com
          </a>
        </div>

        <div>
          <p className="font-bold">GitHub</p>

          <a
            href="https://github.com/aditya-v-1312"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            github.com/aditya-v-1312
          </a>
        </div>

        <div>
          <p className="font-bold">LinkedIn</p>

          <a
            href="https://www.linkedin.com/in/adityachandiramani"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            linkedin.com/in/adityachandiramani
          </a>
        </div>
      </div>
    </div>
  );
}
