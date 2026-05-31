Section A
1. B
2. D
4. B
5. B
6. C
7. C
8. C
9. C
10. B
11. C
12. B
13. C
14. C

Section B
16. TRUE
17. FALSE
18. TRUE
19. FALSE
21. TRUE
23. TRUE

Section C
24. Document
25. mongoose.connect()

Section D
31. SQL database stores data in tables, rows and colums e.g banking apps, while NoSQL stores data in documents e.g social media apps
32. ODM helps us work with MongoDB using JavaScript .Mongoose makes querying and validation easier.

PART TWO
1. C
2. C
3. D
4. B
5. B
6. B
7. A
8. C
9. we don't store plain-text password because hackers can easily steal them if database is leaked
10. it checks if database was changed before hashing them
11. Joi.string().min(8).max(16).required
12. it returns an error object
13. const {username, email, password} = req.body

const {error} =
userValidate.validate({ username,email,password})

if(error){
    return res.status(400).json({
        message:error.details[0].message
    })
}