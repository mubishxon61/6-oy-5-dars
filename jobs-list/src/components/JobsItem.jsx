function timeAgo(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now - date;
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);
  const diffWeek = Math.floor(diffDay / 7);
  const diffMonth = Math.floor(diffDay / 30);
  const diffYear = Math.floor(diffDay / 365);

  if (diffYear > 0) return `${diffYear}y ago`;
  if (diffMonth > 0) return `${diffMonth}mo ago`;
  if (diffWeek > 0) return `${diffWeek}w ago`;
  if (diffDay > 0) return `${diffDay}d ago`;
  if (diffHour > 0) return `${diffHour}h ago`;
  if (diffMin > 0) return `${diffMin}m ago`;
  return "just now";
}

function JobsItem({ job, setFilteredSkills }) {
  const {
    title,
    create_time,
    work_time,
    work_place,
    company_name,
    skills,
    isNew,
    isFeatured,
    image,
  } = job;

  const filteredFn = (skill) => {
    setFilteredSkills((prev) => {
      if (prev.includes(skill)) {
        return prev;
      } else {
        return [...prev, skill];
      }
    });
  };

  return (
    <li
      className={`bg-white flex rounded-[5px] py-8 px-10 shadow-card ${
        isFeatured ? "border-l-[5px] border-primary" : ""
      }`}
    >
      {/* image */}
      <img
        className="rounded-full mr-6"
        src={image}
        alt={title}
        width={88}
        height={88}
      />
      {/* info */}
      <div className="flex flex-col">
        <div className="flex items-center gap-4">
          <h3 className="text-primary font-bold text-lg">{company_name}</h3>
          <div className="flex items-center gap-2 uppercase text-sm text-white font-bold tracking-[-0.11px]">
            {isNew && (
              <span className="bg-primary py-1 px-2 rounded-full flex items-center justify-center">
                NEW!
              </span>
            )}
            {isFeatured && (
              <span className="bg-secondary py-1 px-2 rounded-full flex items-center justify-center">
                featured
              </span>
            )}
          </div>
        </div>
        <h2 className="font-bold text-[1.375rem] text-secondary mb-1.75 hover:text-primary cursor-pointer">
          {title}
        </h2>
        <div className="flex items-center gap-4 text-gray text-lg font-medium tracking-[0.14px]">
          <span>{timeAgo(create_time)}</span>
          <span className="w-1 h-1 rounded-full bg-gray"></span>
          <span>{work_time}</span>
          <span className="w-1 h-1 rounded-full bg-gray"></span>
          <span>{work_place}</span>
        </div>
      </div>
      {/* skils */}
      <ul className="flex items-center gap-4 ml-auto">
        {skills.map((s) => {
          return (
            <li
              onClick={() => filteredFn(s)}
              key={s}
              className="rounded-sm py-1.75 px-2 bg-primary-10 text-primary font-bold tracking-[0.12px] cursor-pointer  hover:bg-primary hover:text-white"
            >
              {s}
            </li>
          );
        })}
      </ul>
    </li>
  );
}

export default JobsItem;