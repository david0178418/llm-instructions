#!/usr/bin/env bash
# Extract twelve consecutive decoded frames without resampling time.
set -eu

if [[ $# -lt 3 || $# -gt 4 || ! $2 =~ ^(0|[1-9][0-9]*)$ || $3 != *.png ]]; then
	echo "Usage: $0 INPUT_VIDEO ZERO_BASED_FRAME OUTPUT.png [WIDTH:HEIGHT:X:Y]" >&2
	exit 2
fi
if [[ ! -f $1 || -e $3 || -L $3 ]]; then
	echo "Supply an existing local video and a new PNG path." >&2
	exit 2
fi

filters="trim=start_frame=$2"
if [[ $# == 4 ]]; then
	if [[ ! $4 =~ ^[1-9][0-9]*:[1-9][0-9]*:[0-9]+:[0-9]+$ ]]; then
		echo "Crop must be WIDTH:HEIGHT:X:Y in pixels." >&2
		exit 2
	fi
	IFS=: read -r width height x y <<< "$4"
	# FFmpeg normally slides an out-of-bounds crop back into the frame.
	# Reject it instead, using the dimensions after any rotation.
	filters="$filters,crop=w='if(lte($x+$width,iw),$width,0)'"
	filters="$filters:h='if(lte($y+$height,ih),$height,0)':x=$x:y=$y:exact=1"
fi

work=$(mktemp -d "${TMPDIR:-/tmp}/motion-sheet.XXXXXXXX")
trap 'rm -f "$work"/*.png && rmdir "$work"' EXIT
ffmpeg -nostdin -v error -xerror -i "file:$1" -map 0:v:0 \
	-vf "$filters,scale=384:-2" -fps_mode passthrough -frames:v 12 "$work/%02d.png"
if [[ ! -f $work/12.png ]]; then
	echo "Choose an earlier start. The clip has fewer than twelve frames left." >&2
	exit 1
fi
ffmpeg -nostdin -v error -xerror -n -i "$work/%02d.png" \
	-vf 'tile=4x3:padding=2' -frames:v 1 -update 1 "file:$3"
