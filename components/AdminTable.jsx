"use client";
import { ErrorBox, Empty, Pagination, Skeleton } from "./ui";


export default function AdminTable({ state, page, setPage, columns, empty, icon }) {
  const { data, loading, error, reload } = state;
  if (error) return <ErrorBox message={error} onRetry={reload} />;
  if (loading && !data) return <Skeleton className="h-72" />;
  if (!data?.data?.length) return <Empty icon={icon} title={empty} />;
  return (
    <>
      <div className={`card table-wrap ${loading ? "opacity-60" : ""}`}>
        <table className="tbl">
          <thead><tr>{columns.map((c) => <th key={c.label}>{c.label}</th>)}</tr></thead>
          <tbody>{data.data.map((r) => <tr key={r._id}>{columns.map((c) => <td key={c.label}>{c.render(r)}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <Pagination page={page} pages={data.pages} onChange={setPage} />
    </>
  );
}
