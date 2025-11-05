import React, { useEffect, useState } from "react";
import PageRenderer from "../components/PageRenderer";

type PageConfig = {
  Title?: string;
  Description?: string;
  Widgets?: any[];
};

const CustomerPage: React.FC = () => {
  const [page, setPage] = useState<PageConfig | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:3001/pages")
      .then((r) => r.json())
      .then((data) => {
        console.log("Fetched JSON:", data); // 👈 check structure
        setPage(data.customer); // ✅ FIX: use data.customer, not data.pages.customer
      })
      .catch((e) => {
        console.error(e);
      })
      .finally(() => setLoading(false));
  }, []);

  const actionHandler = (actionName: string, payload?: any) => {
    switch (actionName) {
      case "OpenAddForm":
        alert("Open Add Form action triggered");
        break;
      default:
        console.warn("Unknown action:", actionName, payload);
    }
  };

  if (loading) return <div style={{ padding: 20 }}>Loading...</div>;
  if (!page) return <div style={{ padding: 20 }}>No page data</div>;

  return (
    <div style={{ padding: 20 }}>
      <h1>{page.Title}</h1>
      <p>{page.Description}</p>

      <PageRenderer widgets={page.Widgets || []} actionHandler={actionHandler} />
    </div>
  );
};

export default CustomerPage;
