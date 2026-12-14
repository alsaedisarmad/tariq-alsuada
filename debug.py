import os, re
path = r'C:\Users\محمد\Desktop\منهج دراسي\tariq-alsuada\isra31\index.html'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

audio_tags = re.findall(r'<audio[^>]*src=["\']([^"\']+)["\']', content)
video_tags = re.findall(r'<video[^>]*src=["\']([^"\']+)["\']', content)
source_tags = re.findall(r'<source[^>]*src=["\']([^"\']+)["\']', content)

print('Audio sources:', audio_tags[:3])
print('Video sources:', video_tags[:3])
print('Source tags:', source_tags[:3])

has_base64_audio = 'data:audio' in content
has_base64_video = 'data:video' in content
has_base64_fonts = 'data:font' in content
print('Base64 audio:', has_base64_audio)
print('Base64 video:', has_base64_video)
print('Base64 fonts:', has_base64_fonts)

size = os.path.getsize(path)
print('File size: {:.1f} MB'.format(size/1024/1024))