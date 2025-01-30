"use client";
import { musicFileUrl  } from "@/lib/constants";
import { useSubportPlayer } from "@/app/context";
import { FaPlayCircle, FaStopCircle } from "react-icons/fa";

function PlayButton({ file }: { file: { name: string } }) {
  const {
    play,
    isPlaying,
    stop,
    updateAudioUrl,
    updateImageUrl,
    audioUrl,
    updateMetaData,
  } = useSubportPlayer();

  //const { user } = useAuthProvider();
  const newMetaData = {
    title: file.name,
    // artist_name: song.artist_name,
    // id: song.id,
    // play_count: song.play_count,
  };
 // const imageFile = file.name
  const audioPath = file.name

  const newImageUrl = "#"
  const newAudioUrl = musicFileUrl(audioPath);

  //const [mounted, setMounted] = React.useState(false);
  //React.useEffect(() => setMounted(true), []);
  // const { data } = useQuery({
  //   queryKey: ["data", song.music_file_url, song.profile_id],
  //   queryFn: async () => {
  //     const result = await getSong(audioPath);
  //     return result; // Return an empty object if result is undefined
  //   },
  //   enabled: !!song.music_file_url && !audio,
  //    refetchOnWindowFocus: false,
  //   refetchOnMount: false,
  // });

  // console.log(audioPath, "audioPath");
  //console.log(newAudioUrl)
  const handlePlay = async (event: React.MouseEvent<HTMLDivElement>) => {
    event.stopPropagation(); // Stop click from propagating to the Link
    event.preventDefault(); // Prevent default link behavior

    if (audioUrl !== newAudioUrl) {
      if (isPlaying) {
        stop();
      }
      updateImageUrl(newImageUrl);
      updateAudioUrl(newAudioUrl);
      updateMetaData(newMetaData);
      await new Promise((resolve) => setTimeout(resolve, 1000));
      play();
    } else {
      play();
    }
  };

  //console.log(audioUrl, newAudioUrl)

  return (
    <>
      {isPlaying && audioUrl === newAudioUrl ? (
        <div
          onClick={stop}
          className="hover:scale-110 duration-300 ease-in-out "
        >
          <FaStopCircle
            size={48}
            className="text-white opacity-80 cursor-pointer"
          />
        </div>
      ) : (
        <div
          onClick={(e: React.MouseEvent<HTMLDivElement>) => handlePlay(e)}
          className="hover:scale-110 duration-300 ease-in-out transform "
        >
          <FaPlayCircle
            size={48}
            className="text-white opacity-80 cursor-pointer"
          />
        </div>
      )}
    </>
  );
}

export default PlayButton;
