import models from "../modelData/models";

function fetchModel(url) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        if (url.includes("/test/info")) {
          resolve(models.schemaInfo());
        } else if (url.includes("/user/list")) {
          resolve(models.userListModel());
        } else if (url.includes("/photosOfUser/")) {
          const userId = url.substring(url.lastIndexOf("/") + 1);
          resolve(models.photoOfUserModel(userId));
        } else if (url.includes("/user/")) {
          const userId = url.substring(url.lastIndexOf("/") + 1);
          const user = models.userModel(userId);
          if (user) {
            resolve(user);
          } else {
            reject(new Error("Not found"));
          }
        } else {
          reject(new Error("Invalid API"));
        }
      } catch (error) {
        reject(error);
      }
    }, 100);
  });
}

export default fetchModel;