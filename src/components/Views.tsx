import Ping from "@/components/Ping";
import { client } from "@/sanity/lib/client";
import { STARTUP_VIEWS_QUERY } from "@/sanity/lib/queries";
import { writeClient } from "@/sanity/lib/write-client";

const Views = async ({ id }: { id: string }) => {
  // @ts-ignore
  const { views: totalViews } = await client
    .withConfig({ useCdn: false })
    .fetch(STARTUP_VIEWS_QUERY, { id });

  // update the number of views
  await writeClient
    .patch(id)
    .set({ views: totalViews + 1 })
    .commit();

  function pluralViews() {
    if (totalViews === 1) {
      return "View";
    } else {
      return "Views";
    }
  }

  return (
    <div className="view-container">
      <div className="absolute -top-2 -right-2">
        <Ping />
      </div>
      <p className="view-text">
        <span className="font-black">
          {totalViews} {pluralViews()}
        </span>
      </p>
    </div>
  );
};
export default Views;
