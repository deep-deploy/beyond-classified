#!/bin/sh
set -eu
cd "$(dirname "$0")/Videos"
cat HD.part00 HD.part01 HD.part02 HD.part03 > Beyond-Classified-E01.mp4
