import { AlertArt } from "../components/AlertArt/AlertArt";
import { useParams } from "react-router";

export function AlertArtPage() {
  const { streamerCode } = useParams();

  return (
    <div>
      <AlertArt streamerCode={streamerCode} />
    </div>
  );
}
