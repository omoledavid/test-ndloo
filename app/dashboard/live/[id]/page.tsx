export default function LiveStreamPage({
  params,
}: {
  params: { id: string | number };
}) {
  const { id } = params;

  console.log("LiveStreamPage id:", id);

  return <div>hi</div>;
}
