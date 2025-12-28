import React from "react";

const page = async ({ params }) => {
  const { slug } = await params;
  return <div>page {slug?.join("/")}</div>;
};

export default page;
