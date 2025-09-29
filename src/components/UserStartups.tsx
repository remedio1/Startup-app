import React from "react";
import { STARTUPS_BY_AUTHOR_QUERY, STARTUPS_QUERY } from "@/sanity/lib/queries";
import { client } from "@/sanity/lib/client";
import StartupCard from "@/components/StartupCard";

const UserStartups = async ({ id }: { id: string }) => {
  const startups = await client.fetch(STARTUPS_BY_AUTHOR_QUERY, { id });

  return (
    <>
      {startups.length > 0 ? (
        startups.map((startup: any) => (
          <StartupCard post={startup} key={startup._id} />
        ))
      ) : (
        <p className="no-results">No results found</p>
      )}
    </>
  );
};
export default UserStartups;
