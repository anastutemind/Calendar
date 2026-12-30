#!/usr/bin/env bash
# A phone the size of a common tall Android: 1264 x 2780 at 490 dpi, which is 413 x 908 to the page.
set -x
sudo mkdir -p /mnt/avd && sudo chown "$USER" /mnt/avd; export ANDROID_AVD_HOME=/mnt/avd
sudo rm -rf /usr/share/dotnet /usr/local/lib/android/sdk/ndk; df -h / /mnt
BIN="$ANDROID_HOME/cmdline-tools/latest/bin"
IMAGE="system-images;android-${API:-36};google_apis;x86_64"
yes | "$BIN/sdkmanager" --install "$IMAGE" emulator platform-tools | grep -v '%' | tail -5
echo no | "$BIN/avdmanager" create avd -n phone -k "$IMAGE" --force
for d in "$ANDROID_AVD_HOME/phone.avd"; do
  [ -f "$d/config.ini" ] && cat >> "$d/config.ini" <<'C'
hw.lcd.width=1264
hw.lcd.height=2780
hw.lcd.density=490
hw.ramSize=3072
hw.cpu.ncore=2
hw.keyboard=yes
hw.gpu.enabled=yes
hw.gpu.mode=swiftshader_indirect
disk.dataPartition.size=2G
C
done
"$ANDROID_HOME/emulator/emulator" -avd phone -no-metrics -no-window -partition-size 2048 -no-audio -no-boot-anim -no-snapshot -gpu ${GPU:-swiftshader_indirect} $MORE -camera-back none -camera-front none -timezone Asia/Kolkata
