import { Playlist, playlists } from "@/lib/data";
import { Image, ScrollView, Text, View } from "react-native";
// interface Props{
//   playlists
// }

export function Playlists() {
  return (
    <View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {playlists.map((item, index) => (
          <PlaylistCard key={index} playlist={item} />
        ))}
      </ScrollView>
    </View>
  );
}

function PlaylistCard({ playlist }: { playlist: Playlist }) {
  return (
    <View className="mr-4 relative rounded-3xl overflow-hidden">
      {playlist.cover && (
        <Image
          style={{ width: 200, height: 200 }}
          source={{ uri: playlist.cover }}
          className="rounded-2xl"
        />
      )}
      <View className="py-3 flex justify-between rounded-3xl">
        <View className="flex-row justify-end"></View>
        <View className="space-y-1">
          <Text className="font-bold text-gray-300">{playlist.name}</Text>
          <View className="flex-row items-center space-x-2"></View>
        </View>
      </View>
    </View>
  );
}
