import os, re
path = r'C:\Users\محمد\Desktop\منهج دراسي\tariq-alsuada\isra31\index.html'
with open(path, 'r', encoding='utf-8') as f:
    content = f.read()

print('Player class:', 'class="player"' in content)
print('data-audio:', 'data-audio=' in content)
print('id="aud":', 'id="aud"' in content)
print('id="ayat":', 'id="ayat"' in content)

idx = content.rfind('lesson.js')
print('lesson.js reference:', idx > 0)

print('__AUDIO__ in content:', '__AUDIO__' in content)

script_idx = content.rfind('<script>')
if script_idx > 0:
    script_content = content[script_idx:script_idx+500]
    print('Last script starts with core.js:', 'const $=' in script_content)

# Check if versesInit is called
print('versesInit:', 'versesInit' in content)
print('AYAT variable:', 'const AYAT' in content)