
function calculateNextBirthday(birthMonth, birthDay, birthYear) {
    
    
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    
   
    const thisBirthday = new Date(currentYear, birthMonth - 1, birthDay);

    const nextYearBirthday = new Date(currentYear + 1, birthMonth - 1, birthDay);
    


    if (birthMonth < 1 || birthMonth > 12) {
      throw new Error("Month must be between 1 and 12");
    }
    
    if (birthDay < 1 || birthDay > 31) {
      throw new Error("Day must be between 1 and 31");
    }
    

    if (currentDate > thisBirthday) {
      return nextYearBirthday;
    } else {
      return thisBirthday;
    }
  }
  


  