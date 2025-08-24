# pip install -r requirements.txt
# Use this this command to install all the required packages^

from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.wait import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.common.exceptions import TimeoutException, NoSuchElementException
# selenium, webdriver, common, and by are all modules. 'By' is a class of the 'by' module


chrome_driver_path = "./chromedriverexe/chromedriver"

options = webdriver.ChromeOptions()
options.add_experimental_option("detach", True)  # Changed to True
options.add_argument("--start-maximized")  # Optional: starts browser maximized
# These options ensure that the webdriver keeps the webpage open until we manually close it 

# driver = webdriver.Chrome(options=options, executable_path=chrome_driver_path)
driver = webdriver.Chrome(options=options)
driver.implicitly_wait(10)  # Add implicit wait
# We create a driver object of the Chrome() class, but we can also create drivers for Safari, Firefox, and more
# We pass in the file path of the 'chromedriver'

try:
    # Load the page
    driver.get("https://www.rei.com/product/184492/cannondale-trail-5-bike")
    
    # Wait up to 10 seconds for price element to be present
    wait = WebDriverWait(driver, 10)
    price = wait.until(
        EC.presence_of_element_located((By.CLASS_NAME, "price-value"))
    )
    
    # Print element details
    print("Element:", price)
    print("Text:", price.text)
    print("Tag name:", price.tag_name)
    print("ID:", price.get_attribute("id"))

except TimeoutException:
    print("Timed out waiting for price element to load")
except NoSuchElementException:
    print("Could not find price element on page")
except Exception as e:
    print(f"An error occurred: {e}")
# Removed driver.quit() to keep browser open




















