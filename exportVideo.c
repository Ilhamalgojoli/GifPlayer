#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int export_video_to_webm(const char *inputPath, const char *outputDir) {
  char outputPath[2048];
  char command[4096];

  const char *filename = strrchr(inputPath, '/');

  if (filename != NULL) {
    filename++;
  } else {
    filename = inputPath;
  }

  char nameOnly[1024];
  snprintf(nameOnly, sizeof(nameOnly), "%s", filename);

  char *dot = strrchr(nameOnly, '.');

  if (dot != NULL) {
    strcpy(dot, ".webm");
  } else {
    strncat(nameOnly, ".webm", sizeof(nameOnly) - strlen(nameOnly) - 1);
  }

  snprintf(outputPath, sizeof(outputPath), "%s/%s", outputDir, nameOnly);

  snprintf(command, sizeof(command),
           "ffmpeg -y -i \"%s\" -an "
           "-filter:v \"format=rgba\" "
           "-c:v libvpx-vp9 "
           "-lossless 1 "
           "-pix_fmt yuva420p "
           "-auto-alt-ref 0 "
           "\"%s\"",
           inputPath, outputPath);

  int result = system(command);

  if (result == 0) {
    printf("%s\n", outputPath);
    return 0;
  }

  fprintf(stderr, "Gagal export video\n");
  return 1;
}

int main() {
  // if (argc < 2) {
  //   fprintf(stderr, "Usage: %s <input_path>\n", argv[0]);
  //   return 1;
  // }

  // const char *inputPath = argv[1];
  const char *outputDir = "/home/duck/Videos/Gif";

  return export_video_to_webm("/home/duck/Videos/Hidamari/gif.gif",
                              "/home/duck/Videos/Gif");
}