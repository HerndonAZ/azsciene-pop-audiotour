"use client";
import {
  Suspense,
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
} from "react";
import {
  formatTime,
  handleLoadedData,
  handleMute,
  handlePause,
  handlePlay,
  handlePlayPause,
  handleSeekChange,
  handleStop,
  handleTimeUpdate,
  handleUnMute,
  handleVolumeChange,
  useAudio,
  useInterval,
  usePlaybackTime,
  usePlayerStore,
  useSetupAudio,
} from "./actions";
import { SiteFile } from "../page";
import { PlayerStore } from "./types";
// Create the player context
export const SubportPlayerContext = createContext<PlayerStore | null>(null);

// Create a custom provider component
export const SubportPlayer = ({ children }: { children: React.ReactNode }) => {
  const {
    currentTime,
    isPlaying,
    audio,
    volume,
    isMuted,
    prevVolume,
    setCurrentTime,
    setPosition,
    setDuration,
    setIsPlaying,
    setAudio,
    setVolume,
    setIsMuted,
    setPrevVolume,
    audioUrl,
    setAudioUrl,
    imageUrl,
    setSongImage,
    setMetaData,
    metaData,
    setPlayTime,
    playTime,
    playThreshold,
    increasePlayTime,
  } = usePlayerStore();
  const audioRef = useRef<HTMLAudioElement>(audio);

//   const updatePlayCount = async () => {
//     try {
//       const { data: song } = await supabase
//         .from("songs")
//         .select("*")
//         .eq("id", metaData.id)
//         .single();
//       if (
//         song &&
//         metaData &&
//         playTime >= playThreshold &&
//         metaData.play_count === song.play_count
//       ) {
//         const { data, error } = await supabase.rpc("increment", {
//           sid: metaData.id!!,
//         });
//         if (error) {
//           return error;
//         }
//         return data;
//       } else {
//         return playTime;
//       }
//     } catch (err) {
//       console.log(err);
//     }
//   };
//   const { data } = useQuery({
//     queryKey: ["data", playTime, playThreshold],
//     queryFn: updatePlayCount,
//     enabled: playTime >= playThreshold,
//   });

  const mute = () => {
    handleMute(0, audioRef, setVolume);
  };

  useAudio(audioUrl || null, setAudio);
  const onLoadedData = useCallback(() => {
    // Set the duration or perform necessary audio setup
  }, []);
  useSetupAudio(
    audioRef,
    audioUrl,
    onLoadedData,
    prevVolume,
    setVolume,
  );

  // usePlaybackTime(audioRef);

  const play = useCallback(() => {
    handlePlay(audioRef, setIsPlaying);
    setPlayTime(0);
  }, [audioRef, setIsPlaying, setPlayTime]);

  // Event handler for pause button
  const pause = useCallback(() => {
    handlePause(audioRef, setIsPlaying);
  }, [audioRef, setIsPlaying]);

  const playPause = useCallback(() => {
    handlePlayPause(audioRef, setIsPlaying);
  }, [audioRef, setIsPlaying]);

  const stop = useCallback(() => {
    handleStop(audioRef, setIsPlaying);
  }, [audioRef, setIsPlaying]);

  const timeUpdate = useCallback(() => {
    handleTimeUpdate(audioRef, setPosition);
    throw Error;
  }, [audioRef, setPosition]);

  const dataLoad = useCallback(() => {
    handleLoadedData(audioRef, setDuration);
  }, [audioRef, setDuration]);

  const seekChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    handleSeekChange(e, audioRef);
  }, [audioRef]);

  const volumeChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    handleVolumeChange(e, audioRef, setVolume);
  }, [audioRef, setVolume]);

  const setMute = () => {
    if (isMuted) {
      handleUnMute(prevVolume, audioRef, setVolume); //ute: set volume to previous volume
    } else {
      setPrevVolume(volume);
      handleMute(0, audioRef, setVolume);
      // setPrevVolume(volume); // Save the current volume before muting
      // setVolume(0); // Mute: set volume to 0
    }
    setIsMuted(!isMuted); // Toggle the mute state
  };

  usePlaybackTime(audioRef);
  useInterval(
    audioRef,
    setCurrentTime,
    isPlaying,
    increasePlayTime,
    playTime,
    playThreshold,
  );
  // console.log(playTime);
  const updateAudioUrl = useCallback(
    (newAudioUrl: string) => {
      setAudioUrl(newAudioUrl);
    },
    [setAudioUrl],
  );
  const updateImageUrl = useCallback(
    (newImageUrl: string) => {
      setSongImage(newImageUrl);
    },

    [setSongImage],
  );

  const updateMetaData = useCallback(
    (newMetadata: SiteFile) => {
      setMetaData(newMetadata);
    },

    [setMetaData],
  );

  // Define the value for the context provider
  const values = useMemo(
    () => ({
      updateAudioUrl,
      updateImageUrl,
      updateMetaData,
      metaData,
      audioUrl,
      imageUrl,
      setAudioUrl,
      audioRef,
      currentTime,
      setCurrentTime,
      isPlaying,
      setIsPlaying,
      volumeChange,
      volume,
      isMuted,
      setMute,
      handlePlay,
      handlePause,
      handleStop,
      formatTime,
      handleTimeUpdate,
      handleLoadedData,
      handleSeekChange,
      useInterval,
      usePlaybackTime,
      setDuration,
      setPosition,
      timeUpdate,
      dataLoad,
      seekChange,
      play,
      pause,
      stop,
      mute,
      playPause,
      setVolume, // Add this
      setIsMuted, // Add this
      setPrevVolume, // Add this
  //    audioInstance, // Add this
   //   setAudioInstance, // Add this
    }),
    [
      updateAudioUrl,
      updateImageUrl,
      updateMetaData,
      metaData,
      audioUrl,
      imageUrl,
      setAudioUrl,
      audioRef,
      currentTime,
      setCurrentTime,
      isPlaying,
      setIsPlaying,
      volumeChange,
      volume,
      isMuted,
      setMute,
      handlePlay,
      handlePause,
      handleStop,
      formatTime,
      handleTimeUpdate,
      handleLoadedData,
      handleSeekChange,
      useInterval,
      usePlaybackTime,
      setDuration,
      setPosition,
      timeUpdate,
      dataLoad,
      seekChange,
      play,
      pause,
      stop,
      mute,
      playPause,
      setVolume, // Add this
      setIsMuted, // Add this
      setPrevVolume, // Add this
     // audioInstance, // Add this
   //   setAudioInstance, // Add this
    ]
  );

  //const valuesMemo = useMemo(() => values, [values]);

  return (
    <SubportPlayerContext.Provider value={values}>
      <Suspense>{children}</Suspense>
    </SubportPlayerContext.Provider>
  );
};

// Custom hook to access the player context
export const useSubportPlayer = () => useContext(SubportPlayerContext);