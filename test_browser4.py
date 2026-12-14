from playwright.sync_api import sync_playwright
import os

file_path = os.path.abspath(r'C:\Users\محمد\Desktop\منهج دراسي\tariq-alsuada\isra31\index.html')
file_url = 'file://' + file_path.replace('\\', '/')

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page()
    console_logs = []
    page.on('console', lambda msg: console_logs.append('{0}: {1}'.format(msg.type, msg.text)))
    page.on('pageerror', lambda err: console_logs.append('PAGE ERROR: {0}\nStack: {1}'.format(err.message, err.stack)))
    
    page.goto(file_url, wait_until='networkidle', timeout=60000)
    page.wait_for_timeout(8000)
    
    with open('test_output4.txt', 'w', encoding='utf-8') as out:
        for log in console_logs:
            out.write('{0}\n'.format(log))
    
    browser.close()