import os
for lesson in ['isra31', 'isra78', 'isra105']:
    path = os.path.join(r'C:\Users\محمد\Desktop\منهج دراسي\tariq-alsuada', lesson, 'index.html')
    if os.path.exists(path):
        size = os.path.getsize(path)
        with open(path, 'r', encoding='utf-8') as f:
            content = f.read()
        checks = {
            'certPrintArea': 'certPrintArea' in content,
            'certPrint': 'certPrint' in content,
            'pPrint': 'id="pPrint"' in content,
            'printCSS': 'print-color-adjust' in content,
            'certCanvas': 'certCanvas' in content,
            'valuesCard': 'valuesCard' in content,
            'printImage': 'printImage' in content,
        }
        print('{0} ({1}KB): {2}'.format(lesson, size//1024, ' | '.join('{0}={1}'.format(k,v) for k,v in checks.items())))