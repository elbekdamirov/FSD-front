import { memo } from "react";

export const Seeds = memo(() => {
  return (
    <section className="container w-full font-lexend rounded-xl bg-[#FFE62E17] mt-4">
      <div className="container mx-auto py-10 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-py">
          We sell seeds
        </h2>
        <p className="text-fh mt-2">
          that always sprout and gardening supplies which never break
        </p>
      </div>
    </section>
  );
});
