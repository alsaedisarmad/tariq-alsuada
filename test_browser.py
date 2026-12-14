from playwright.sync_api import sync_playwright
import os

file_path = os.path.abspath(r'C:\Users\محمد\Desktop\منهج دراسي\tariq-alsuada\isra31\index.html')
file_url = 'file://' + file_path.replace('\\', '/')

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page()
    console_logs = []
    page.on('console', lambda msg: console_logs.append('{0}: {1}'.format(msg.type, msg.text)))
    page.on('pageerror', lambda err: console_logs.append('ERROR: {0}'.format(err)))
    
    page.goto(file_url, wait_until='networkidle', timeout=60000)
    page.wait_for_timeout(3000)
    
    # Check if page loaded
    title = page.title()
    with open('test_output.txt', 'w', encoding='utf-8') as out:
        out.write('Title: {0}\n'.format(title))
        
        # Check for player
        player = page.locator('.player')
        out.write('Player exists: {0}\n'.format(player.count() > 0))
        
        # Check for audio element
        audio = page.locator('#aud')
        out.write('Audio element exists: {0}\n'.format(audio.count() > 0))
        if audio.count() > 0:
            src = audio.get_attribute('src')
            out.write('Audio src: {0}\n'.format(src[:100] if src else 'None'))
        
        # Check for verses
        ayat = page.locator('#ayat')
        out.write('Ayat element exists: {0}\n'.format(ayat.count() > 0))
        if ayat.count() > 0:
            out.write('Ayat content: {0}\n'.format(ayat.inner_text()[:200]))
        
        # Check for errors
        for log in console_logs:
            out.write('{0}\n'.format(log))
    
    # Take screenshot
    page.screenshot(path='test_screenshot.png', full_page=True)
    
    browser.close()