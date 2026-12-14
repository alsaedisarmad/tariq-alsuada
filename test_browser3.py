from playwright.sync_api import sync_playwright
import os

file_path = os.path.abspath(r'C:\Users\محمد\Desktop\منهج دراسي\tariq-alsuada\isra31\index.html')
file_url = 'file://' + file_path.replace('\\', '/')

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page()
    console_logs = []
    page.on('console', lambda msg: console_logs.append('{0}: {1}'.format(msg.type, msg.text)))
    page.on('pageerror', lambda err: console_logs.append('PAGE ERROR: {0}'.format(err)))
    
    page.goto(file_url, wait_until='networkidle', timeout=60000)
    page.wait_for_timeout(8000)
    
    with open('test_output3.txt', 'w', encoding='utf-8') as out:
        # Check for player
        player = page.locator('.player')
        out.write('Player exists: {0}\n'.format(player.count() > 0))
        
        # Check for audio element
        audio = page.locator('#aud')
        out.write('Audio element exists: {0}\n'.format(audio.count() > 0))
        
        # Check for verses
        ayat = page.locator('#ayat')
        out.write('Ayat element exists: {0}\n'.format(ayat.count() > 0))
        if ayat.count() > 0:
            out.write('Ayat content: "{0}"\n'.format(ayat.inner_text()[:500]))
        
        # Check for cert area
        cert_area = page.locator('#certArea')
        out.write('CertArea element exists: {0}\n'.format(cert_area.count() > 0))
        if cert_area.count() > 0:
            out.write('CertArea content: "{0}"\n'.format(cert_area.inner_text()[:500]))
        
        # Check for errors with full stack traces
        for log in console_logs:
            out.write('{0}\n'.format(log))
        
        # Try to evaluate JS to see what's in window
        try:
            result = page.evaluate('''() => {
                return {
                    hasVersesInit: typeof versesInit === 'function',
                    hasAyat: !!document.getElementById('ayat'),
                    hasCertArea: !!document.getElementById('certArea'),
                    ayatHTML: document.getElementById('ayat')?.innerHTML?.substring(0, 200) || 'null',
                    certAreaHTML: document.getElementById('certArea')?.innerHTML?.substring(0, 200) || 'null',
                    ST: typeof ST !== 'undefined',
                    versesInitDefined: typeof versesInit !== 'undefined'
                };
            }''')
            out.write('\nJS Evaluation:\n')
            for k, v in result.items():
                out.write('  {0}: {1}\n'.format(k, v))
        except Exception as e:
            out.write('JS Evaluation error: {0}\n'.format(e))
    
    page.screenshot(path='test_screenshot3.png', full_page=True)
    browser.close()