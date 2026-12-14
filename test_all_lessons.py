from playwright.sync_api import sync_playwright
import os

lessons = ['isra31', 'isra78', 'isra105']

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    
    for lesson in lessons:
        file_path = os.path.abspath(r'C:\Users\محمد\Desktop\منهج دراسي\tariq-alsuada\{0}\index.html'.format(lesson))
        file_url = 'file://' + file_path.replace('\\', '/')
        
        page = browser.new_page()
        console_logs = []
        page.on('console', lambda msg: console_logs.append('{0}: {1}'.format(msg.type, msg.text)))
        page.on('pageerror', lambda err: console_logs.append('PAGE ERROR: {0}\nStack: {1}'.format(err.message, err.stack)))
        
        page.goto(file_url, wait_until='networkidle', timeout=60000)
        page.wait_for_timeout(5000)
        
        # Check for JS errors
        js_errors = [log for log in console_logs if log.startswith('PAGE ERROR')]
        
        # Get content
        ayat = page.locator('#ayat')
        cert_area = page.locator('#certArea')
        
        print('=== {0} ==='.format(lesson))
        print('  JS Errors: {0}'.format(len(js_errors)))
        for err in js_errors:
            print('    {0}'.format(err))
        
        if ayat.count() > 0:
            content = ayat.inner_text()[:100]
            print('  Ayat content: {0}...'.format(content))
        
        if cert_area.count() > 0:
            content = cert_area.inner_text()[:100]
            print('  CertArea content: {0}...'.format(content))
        
        page.close()
    
    browser.close()
    print('\nAll lessons tested!')