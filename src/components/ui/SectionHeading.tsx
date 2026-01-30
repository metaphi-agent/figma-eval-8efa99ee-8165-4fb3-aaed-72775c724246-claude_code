interface SectionHeadingProps {
  title: string;
  description?: string;
}

export function SectionHeading({ title, description }: SectionHeadingProps) {
  return (
    <div className="flex flex-row items-start gap-10 px-[100px] w-full">
      <h2 className="bg-green px-2 rounded-[7px] text-[40px] font-medium leading-[51px] whitespace-nowrap">
        {title}
      </h2>
      {description && (
        <p className="text-lg leading-[23px] max-w-[580px]">
          {description}
        </p>
      )}
    </div>
  );
}
