import { Builder, By, Key, until } from "selenium-webdriver";

const example = async () => {
    let driver = await new Builder().forBrowser("chrome").build();

   
        // Navigate to the todo app
        await driver.get("file:///C:/Users/Angenlois1975/Downloads/sample_todo_app/sample_todo_app/index.html");

        // Add the todo item
        await driver.findElement(By.id("taskInput")).sendKeys("Learn Selenium", Key.RETURN);

        await driver.wait(until.elementLocated(By.xpath("//li[contains(text(),'Learn Selenium')]")), 5000);

    
        // Quit the browser
        await driver.quit();
    

};

example();
