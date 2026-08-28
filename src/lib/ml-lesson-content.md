## What Is Machine Learning? — Teaching Computers to Learn

Welcome to Lesson 2 of 78 in the TestAI Gurukulam. In Lesson 1, we explored what Artificial Intelligence means. Now we zoom in on its most important branch — **Machine Learning**. By the end of this lesson, you will understand what ML is, how it differs from traditional programming, the three main types of learning, how models actually learn, and why every software tester needs to understand these concepts. Let us begin.

---

## A Story That Makes It All Click

Imagine you are teaching a five-year-old to recognise different fruits. You do not hand the child a rulebook that says "Apples are round, red, and 7 cm in diameter. Bananas are curved, yellow, and 15 cm long." Instead, you simply hold up fruits, one at a time, and say the name.

"This is an apple."

"This is a banana."

"Nope — that is an orange."

After seeing fifty or sixty examples, the child's brain quietly builds an internal model. The child has never read a rulebook, yet they can look at a fruit they have never seen before — say, a green apple — and still say, "That is an apple." They learned the pattern from examples, not from instructions.

**Machine Learning works the same way.** You show a computer thousands of examples. Instead of you writing the rules, the computer discovers the rules on its own. That single idea — letting the machine learn patterns from data rather than following hand-coded instructions — is the beating heart of Machine Learning.

---

## What Is Machine Learning? — The Plain English Definition

**Machine Learning (ML) is a way of teaching computers to make decisions or predictions by showing them examples, instead of programming explicit rules.**

Let us break that down:

- **"Teaching computers"** — the computer does not start out knowing anything about your problem. You must provide it with data.
- **"Make decisions or predictions"** — ML is about outputs. Will this email be spam? What price will this house sell for? Is this transaction fraudulent?
- **"By showing them examples"** — you feed the computer data that includes both inputs and the correct answers. The computer studies these examples.
- **"Instead of programming explicit rules"** — in traditional software, a developer writes `if email contains "free money" then mark as spam`. In ML, the computer figures out the pattern on its own.

Here is a one-sentence definition you can remember:

> **Traditional programming: a human writes rules for the computer to follow.**
> **Machine Learning: the computer writes its own rules by studying data.**

That is the entire shift. Everything else in ML is just variations on this theme.

---

## Traditional Programming vs Machine Learning vs Data Science

People often confuse these three terms. Let us draw a clear line between them.

### Traditional Programming

In traditional programming, a developer analyses the problem, understands the rules, and writes code that implements those rules. The computer follows the instructions exactly.

**Example:** You want a program that calculates the total price of items in a shopping cart.

```
total = 0
for item in cart:
    total = total + item.price
return total
```

The developer knew the rule (add up prices) and coded it explicitly. The computer does not "learn" anything — it just follows orders.

**When this works well:** The rules are clear, fixed, and fully understood by the developer. Tax calculations, sorting algorithms, login authentication — these are all rule-based problems.

**When this falls apart:** The rules are too complex, too numerous, or simply unknown. Try writing explicit rules for "Is this a picture of a cat?" and you will quickly see the problem.

### Machine Learning

In Machine Learning, the developer does not write rules. Instead, the developer provides data and chooses an algorithm. The algorithm studies the data and creates its own internal model — a set of patterns it has discovered.

**Example:** You want a system that detects spam emails. Instead of writing rules like "if subject contains 'free money', flag as spam," you collect 100,000 emails that have already been labelled "spam" or "not spam." You feed this data to an ML algorithm. The algorithm studies the examples and learns its own rules — perhaps noticing that emails from unknown senders with the word "discount" and three exclamation marks are usually spam.

**The key difference:** The developer chooses the algorithm and provides the data, but the computer figures out the rules.

### Data Science

Data Science is a broader field that uses statistical methods, programming, and domain knowledge to extract insights from data. Machine Learning is one tool that data scientists use, but data science also includes:

- **Exploratory Data Analysis (EDA):** Looking at data to understand its shape, trends, and anomalies
- **Data Visualisation:** Creating charts and dashboards
- **Statistical Modelling:** Hypothesis testing, regression analysis
- **Business Intelligence:** Turning data into actionable decisions

Think of it this way: Data Science is the entire kitchen. Machine Learning is one of the most powerful appliances in that kitchen.

### Summary Table

| Aspect | Traditional Programming | Machine Learning | Data Science |
|--------|------------------------|------------------|--------------|
| **Input** | Rules + Data | Data + Expected Outputs | Raw Data |
| **Output** | Program that follows rules | Model that makes predictions | Insights, predictions, visualisations |
| **Human Role** | Writes every rule | Provides data, chooses algorithm | Analyses, interprets, communicates |
| **Best For** | Clear, known rules | Patterns too complex to code manually | Understanding data and extracting value |
| **Example** | Calculator app | Spam filter, recommendation engine | Sales dashboard, customer segmentation report |

---

## The Three Types of Machine Learning

Machine Learning is not one technique — it is a family of approaches. There are three fundamental types, and understanding them is like knowing the three basic cooking methods. Once you get these, you can understand any ML system you encounter.

### 1. Supervised Learning — Learning with a Teacher

This is the most common type of ML and the easiest to understand. In Supervised Learning, you give the model **labelled data** — meaning every training example comes with the correct answer attached.

**Analogy:** Imagine a teacher in a classroom. The teacher shows students 1,000 photos, each one labelled "cat" or "dog." The students study these labelled examples. After enough practice, when the teacher shows a new, unlabelled photo, the students can correctly identify whether it is a cat or a dog.

**How it works in practice:**

1. You collect data where each row has inputs (features) and a known output (label).
2. You split the data into a training set and a test set.
3. You feed the training set to an algorithm. The algorithm adjusts its internal parameters to minimise errors.
4. You evaluate the trained model on the test set to see how well it performs on data it has never seen.

**Supervised Learning has two sub-types:**

**Classification** — predicting a category or class.

- Is this email spam or not spam? (2 classes)
- Is this transaction fraudulent, suspicious, or legitimate? (3 classes)
- What digit is written in this image? (10 classes: 0 through 9)
- What species of iris is this flower? (3 classes)

The output is a **category**. The model learns to draw boundaries between classes.

**Regression** — predicting a continuous number.

- What price will this house sell for?
- What will the temperature be tomorrow?
- How many customers will visit the store today?
- How many defects will this batch produce?

The output is a **number**. The model learns to fit a curve (or line) through the data.

**Real-world examples testers will encounter:**

- **Email spam filters:** Trained on millions of emails labelled "spam" or "ham" (not spam). The model learns to classify incoming emails.
- **Credit scoring:** Trained on historical loan data with labels "defaulted" or "paid back." The model predicts whether a new applicant is likely to default.
- **Medical diagnosis:** Trained on X-rays labelled "pneumonia" or "healthy." The model helps doctors flag potential cases.
- **Fraud detection:** Trained on transactions labelled "fraudulent" or "legitimate." The model flags suspicious transactions in real time.
- **Recommendation systems:** Trained on user behaviour data (what users liked, clicked, or purchased) to predict what they will enjoy next.

### 2. Unsupervised Learning — Finding Hidden Patterns

In Unsupervised Learning, there are **no labels**. You give the model raw data and say, "Find structure in this." The model explores the data on its own and discovers patterns you might not have known existed.

**Analogy:** Imagine dumping 10,000 unsorted photos on a table and telling someone, "Organise these." Without being told what any photo contains, the person starts grouping similar photos together — all the beach photos in one pile, all the birthday party photos in another, all the food photos in a third. They found structure that was always there but invisible until someone looked.

**Three main approaches:**

**Clustering** — grouping similar data points together.

- **Customer segmentation:** An e-commerce company has millions of customers. By clustering them based on purchase history, browsing behaviour, and demographics, they discover distinct groups: "bargain hunters," "premium buyers," "occasional shoppers," "loyal fans." Each group gets different marketing strategies.
- **Document clustering:** A law firm has 50,000 legal documents. Clustering groups them by topic — contracts, court rulings, patents, correspondence — without anyone reading each document.

**Dimensionality Reduction** — simplifying complex data.

- A dataset might have 500 features per data point. Dimensionality reduction compresses this to, say, 50 features while preserving the most important information. This makes data easier to visualise and faster to process.

**Anomaly Detection** — finding unusual data points.

- Credit card companies use this to spot transactions that look nothing like a customer's normal spending pattern.
- Manufacturing plants use this to detect defective products on an assembly line.
- Network security tools use this to identify unusual traffic that might indicate a cyberattack.

**Real-world examples testers will encounter:**

- **Netflix and YouTube recommendations:** Clustering viewers by taste to suggest content they are likely to enjoy.
- **Customer segmentation for targeted marketing:** Grouping shoppers so each group receives personalised advertisements.
- **Fraud detection:** Flagging transactions that deviate significantly from normal patterns.
- **Healthcare:** Grouping patients with similar symptoms to discover new disease subtypes.

### 3. Reinforcement Learning — Learn by Doing

Reinforcement Learning (RL) is fundamentally different from the other two. There is no pre-labelled dataset. Instead, an **agent** (the learner) interacts with an **environment** (a game, a robot, a simulation), takes **actions**, and receives **rewards** or **penalties**. Over time, the agent learns which actions lead to the highest total reward.

**Analogy:** Imagine training a puppy. You do not give the puppy a textbook. Instead, the puppy tries things — sitting, jumping, barking. When it sits on command, you give it a treat (positive reward). When it chews your shoes, you say "No" (negative reward). Over hundreds of interactions, the puppy learns which behaviours earn treats and which do not. It learns a **policy** — a strategy for maximising treats.

**How it works:**

1. The agent observes the current state of the environment.
2. The agent takes an action.
3. The environment transitions to a new state.
4. The agent receives a reward (or penalty).
5. Repeat millions of times until the agent learns an optimal policy.

**Real-world examples:**

- **Game-playing AI:** AlphaGo (DeepMind) learned to play Go at superhuman level by playing millions of games against itself. It was not told the rules of good play — it discovered them through trial, error, and reward.
- **Self-driving cars:** The car (agent) interacts with traffic (environment), makes decisions (steer, accelerate, brake), and receives feedback (stayed in lane = good, hit a curb = bad).
- **Robotics:** A robot learns to walk by trying millions of gaits, keeping the ones that move it forward fastest.
- **Dynamic pricing:** An e-commerce platform adjusts prices in real time based on demand, learning which price points maximise revenue.

### Comparison Table

| Aspect | Supervised Learning | Unsupervised Learning | Reinforcement Learning |
|--------|--------------------|-----------------------|----------------------|
| **Data** | Labelled (input + correct output) | Unlabelled (input only) | No dataset — learns from interaction |
| **Goal** | Predict output for new inputs | Discover hidden patterns | Learn best actions through trial and error |
| **Feedback** | Correct answer provided | No feedback — self-discovery | Reward or penalty signal |
| **Analogy** | Teacher showing flashcards | Sorting a pile of mixed photos | Puppy training with treats |
| **Common Tasks** | Classification, Regression | Clustering, Anomaly Detection | Game AI, Robotics, Navigation |
| **Example** | Spam filter, Price prediction | Customer segmentation, Recommendation | AlphaGo, Self-driving cars |

---

## How Machine Learning Models Actually Learn

Now that you know the types, let us look at how a model goes from "knows nothing" to "can make accurate predictions." This process is called **training**, and it follows a specific lifecycle.

### The ML Project Lifecycle — Step by Step

**Step 1: Data Collection**

Everything starts with data. You need real-world examples that represent the problem you are trying to solve.

- For a spam filter: thousands of emails, each labelled "spam" or "not spam"
- For a house price predictor: thousands of houses with their features (area, number of rooms, location) and their actual selling prices
- For a cat-vs-dog classifier: thousands of images, each labelled "cat" or "dog"

The quality and quantity of your data directly determines the quality of your model. This is why data scientists often say "garbage in, garbage out."

**Step 2: Data Preparation and Cleaning**

Real-world data is messy. It has missing values, duplicates, incorrect formats, and outliers. Data preparation involves:

- Handling missing values (filling them in or removing those rows)
- Removing duplicates
- Converting data to consistent formats
- Normalising or scaling numerical values (so that "house price in lakhs" and "number of rooms" are on comparable scales)
- Encoding categorical data (converting "Red," "Green," "Blue" into numbers the model can work with)

This step often takes 60-80% of a data scientist's time. It is not glamorous, but it is essential.

**Step 3: Exploratory Data Analysis (EDA)**

Before building a model, you need to understand your data. EDA involves:

- Computing summary statistics (mean, median, standard deviation)
- Creating visualisations (histograms, scatter plots, box plots)
- Looking for correlations between features
- Identifying outliers and anomalies
- Understanding the distribution of your target variable

EDA helps you make informed decisions about which features to use, which algorithms might work best, and whether your data has problems that need fixing.

**Step 4: Feature Engineering**

Features are the individual measurable properties of your data. Feature engineering is the art and science of creating, selecting, and transforming features to improve model performance.

**Example:** For a house price predictor, your raw data might include the address. From that address, you could engineer features like:

- Distance to the nearest school
- Neighbourhood average income
- Year the house was built
- Square footage per room

Good feature engineering can dramatically improve a model's performance — sometimes more than switching algorithms.

**Step 5: Model Selection**

You choose an algorithm (or multiple algorithms) to try. Popular choices include:

- **Linear Regression** — for simple regression problems
- **Logistic Regression** — for binary classification
- **Decision Trees and Random Forests** — versatile, easy to interpret
- **Support Vector Machines (SVM)** — powerful for classification
- **Neural Networks** — for complex, high-dimensional problems
- **Gradient Boosting (XGBoost, LightGBM)** — often wins competitions

There is no single "best" algorithm. The right choice depends on your data size, data type, problem complexity, and interpretability requirements.

**Step 6: Training**

This is where the magic happens. You feed the training data to the chosen algorithm. The algorithm:

1. Makes a prediction for a training example.
2. Compares the prediction to the actual answer.
3. Calculates how wrong it was (this is called the **loss** or **error**).
4. Adjusts its internal parameters to reduce the error.
5. Repeats steps 1-4 millions of times until the error is acceptably low.

This process of adjusting parameters based on errors is the essence of "learning." The model is literally learning from its mistakes.

**Step 7: Evaluation**

You test the trained model on data it has never seen before (the **test set**). This tells you how well the model generalises to new situations.

Key metrics include:

- **Accuracy:** What percentage of predictions were correct?
- **Precision:** When the model predicted "positive," how often was it right?
- **Recall:** Of all actual positive cases, how many did the model catch?
- **F1 Score:** A balance between precision and recall.
- **Mean Squared Error (MSE):** How far off were the model's numerical predictions on average?

We will cover these metrics in depth in a later lesson. For now, just know that evaluating on unseen data is how you determine whether your model actually works or has simply memorised the training data.

**Step 8: Deployment and Monitoring**

The trained model is put into production — integrated into an application, website, or system where it can make real-time predictions. But the job is not done:

- **Data drift** can occur when the real-world data changes over time (customer behaviour shifts, market conditions change).
- **Model drift** means the model's performance degrades as the data it encounters diverges from its training data.
- **Monitoring** ensures the model continues to perform well and triggers retraining when needed.

---

## Features and Labels — The Vocabulary of ML Data

Understanding the terms "features" and "labels" is essential because they appear everywhere in ML.

### What Are Features?

Features are the **input variables** — the measurable properties of your data that the model uses to make predictions. Think of them as the clues a detective examines.

**Example: Predicting house prices**

| Feature | Type | Example Value |
|---------|------|---------------|
| Square footage | Numerical | 1,500 sq ft |
| Number of bedrooms | Numerical | 3 |
| Neighbourhood | Categorical | Koramangala |
| Year built | Numerical | 2015 |
| Has swimming pool | Boolean (0/1) | Yes (1) |

Each row in your dataset is one house. Each column is a feature. The model learns the relationship between these features and the price.

### What Are Labels?

Labels are the **output variable** — the thing you are trying to predict. In Supervised Learning, labels are the "correct answers" in your training data.

**Example: Spam detection**

- **Features:** Subject line, sender address, number of links, time sent, email body text
- **Label:** "spam" or "not spam"

The model learns to map features to labels. Once trained, it can predict the label for new emails where the label is unknown.

### Feature vs Label — A Simple Rule

If you can control or measure it before making a prediction, it is a **feature**. If it is the answer you are trying to predict, it is the **label**.

In a dataset, the label is usually one column, and everything else is a feature. Sometimes a dataset has multiple potential labels — in that case, you choose one to predict and treat the others as features (or ignore them).

---

## Common ML Terminologies Every Tester Should Know

When you work with AI/ML systems, you will encounter these terms constantly. Here is a glossary with plain-English explanations:

**Model:** The mathematical structure that has been trained on data. It is the "brain" that makes predictions. Think of it as the student's understanding after studying — it is the learned knowledge, not the raw data.

**Algorithm:** The method or recipe used to train the model. Linear Regression, Decision Trees, Neural Networks — these are all algorithms. The algorithm defines how the model learns; the model is what results from that learning.

**Dataset:** The collection of data used for training and/or testing. A dataset is typically a table where rows are individual examples and columns are features (plus one label column).

**Training Data:** The portion of the dataset that the model learns from. The model sees the answers in this data and adjusts itself accordingly.

**Test Data:** The portion of the dataset held back during training. The model never sees this data. After training, you use the test data to evaluate how well the model generalises.

**Validation Data:** A third portion of data used during training to tune the model's settings (hyperparameters). Think of it as a practice exam before the real exam.

**Prediction / Inference:** What the model outputs when given new, unseen data. During training, the model learns. During inference, the model applies what it learned.

**Loss / Cost / Error:** A number that measures how wrong the model's predictions are. During training, the goal is to minimise this number. Common loss functions include Mean Squared Error (for regression) and Cross-Entropy Loss (for classification).

**Accuracy:** The percentage of correct predictions. Simple but can be misleading on imbalanced data (more on this in a later lesson).

**Parameters / Weights / Biases:** The internal numbers that the model adjusts during training. These are the "knobs" the model turns to improve its predictions. A neural network with millions of parameters has millions of knobs.

**Hyperparameters:** Settings that you (the human) choose before training begins — things like learning rate, number of layers, batch size. They are not learned from data; they are set by the engineer.

**Overfitting:** When a model memorises the training data instead of learning general patterns. It performs brilliantly on training data but poorly on new data. Like a student who memorised the textbook but cannot answer questions that are worded differently.

**Underfitting:** When a model is too simple to capture the patterns in the data. It performs poorly on both training data and test data. Like a student who did not study at all.

**Epoch:** One complete pass through the entire training dataset. Models typically train for multiple epochs, improving with each pass.

**Batch Size:** The number of training examples the model processes before updating its parameters. Processing all data at once is "batch gradient descent"; processing one example at a time is "stochastic gradient descent"; processing small groups is "mini-batch gradient descent."

**Bias:** In ML, this term has two meanings:
1. **Model bias:** The tendency of a model to make systematically wrong assumptions (too simple, misses patterns).
2. **Statistical bias:** The difference between the model's average prediction and the true value.

**Variance:** How much the model's predictions change when trained on different subsets of data. High variance means the model is unstable and overly sensitive to small changes in training data.

---

## Real-World ML Examples Testers Will Encounter

As a software tester, you will increasingly test systems that use ML. Here are the most common scenarios:

### 1. Spam and Phishing Detection

Email providers use ML models trained on millions of emails to classify incoming messages as spam or legitimate. When testing an email system, you need to understand that:

- The model can make mistakes (false positives — real emails marked as spam; false negatives — spam that gets through).
- The model needs regular retraining as spammers adapt their techniques.
- Edge cases matter: what happens with emails in different languages, with images instead of text, or with deliberately obfuscated words?

### 2. Recommendation Engines

Netflix, Amazon, YouTube, Spotify — they all use ML to recommend content or products. When testing a recommendation system, consider:

- Does the recommendation make sense given the user's history?
- Does the system avoid filter bubbles (only showing the same type of content)?
- How does it handle new users with no history (the cold-start problem)?
- Does it handle diverse user preferences fairly?

### 3. Fraud Detection

Banks and payment processors use ML to flag suspicious transactions in real time. Key testing considerations:

- What is the acceptable false positive rate? Blocking legitimate transactions frustrates customers.
- Does the system adapt to new fraud patterns?
- How quickly does it detect new fraud techniques?
- What happens during peak transaction times (festivals, sales events)?

### 4. Voice Assistants and Chatbots

Siri, Alexa, Google Assistant, and customer service chatbots all use ML for natural language understanding. Testing considerations:

- Does the system understand different accents and dialects?
- How does it handle ambiguous or poorly worded queries?
- What happens when it encounters slang or code-switching (mixing two languages)?
- How does it handle edge cases: whispered speech, background noise, multiple speakers?

### 5. Image Recognition

Facial recognition on phones, quality inspection on factory lines, medical image analysis. Testing considerations:

- Does it work across diverse demographics (skin tones, ages, genders)?
- What are the failure modes? Under what conditions does accuracy drop?
- How does it handle poor lighting, unusual angles, or partial occlusion?
- In medical imaging, what are the consequences of false positives vs false negatives?

### 6. Autonomous Systems

Self-driving cars, drone navigation, warehouse robots. Testing considerations:

- How does the system handle rare but critical edge cases (a child running into the road, a sudden obstacle)?
- What are the safety margins? At what confidence level does the system take action?
- How does it handle degraded sensors (rain, fog, dirt on camera)?

---

## Why Testers Need to Understand ML

You might be thinking: "I test software. Why do I need to know about machine learning?" Here is why.

### Traditional Testing Assumptions Break Down

In traditional software testing, you work with **deterministic systems** — the same input always produces the same output. If you log in with correct credentials, you get in. Every time. Without exception.

ML systems are **non-deterministic**. The same input might produce slightly different outputs. A spam filter might classify the same email as "spam" one day and "not spam" the next, depending on when the model was last retrained and what data it has seen.

This means:

- **Reproducibility is harder.** You cannot always reproduce a bug by simply re-entering the same input.
- **Pass/fail criteria are fuzzy.** Instead of "correct" or "incorrect," you are working with probabilities and thresholds.
- **Edge cases are infinite.** Traditional software has a finite set of possible inputs. ML systems must handle the entire space of possible real-world inputs.

### New Types of Bugs

ML systems have unique failure modes that traditional testing does not cover:

- **Data bias:** The model performs well on majority groups but poorly on minority groups. A facial recognition system might be 99% accurate for light-skinned faces but only 65% for dark-skinned faces.
- **Adversarial attacks:** Small, carefully crafted changes to input data can fool the model. Adding a few pixels to a "stop" sign image might cause the model to classify it as a "speed limit 45" sign.
- **Concept drift:** The world changes. A model trained on pre-COVID shopping patterns may perform poorly during and after the pandemic because consumer behaviour has fundamentally shifted.
- **Data leakage:** Information from the test set accidentally leaks into the training process, giving an illusion of high accuracy that does not hold in production.

### The Tester's New Role

Understanding ML does not mean you need to become a data scientist. It means you need to:

1. **Ask the right questions.** "What data was this model trained on? Does it represent all user demographics? How was it evaluated?"
2. **Design smarter test cases.** Include edge cases, adversarial inputs, and demographic diversity in your test data.
3. **Understand metrics.** Accuracy alone is not enough. You need to understand precision, recall, and when each matters more.
4. **Test for fairness.** Does the model treat all user groups equally? Are there hidden biases?
5. **Monitor in production.** Testing does not end at deployment. ML models need continuous monitoring for drift and degradation.
6. **Communicate effectively with data science teams.** You need a shared vocabulary to discuss model behaviour, failures, and improvements.

---

## A Practical Example: Building Intuition

Let us walk through a complete ML scenario to tie everything together.

**Problem:** An e-commerce company wants to predict whether a customer will make a purchase within the next 7 days.

**Step 1 — Data Collection:** The company collects data on 500,000 customers, including their browsing history, past purchases, time spent on site, items added to cart, and whether they eventually purchased within 7 days (the label: "purchased" or "did not purchase").

**Step 2 — Data Preparation:** Missing values in "time spent on site" are filled with the median. Categorical features like "device type" (mobile, desktop, tablet) are converted to numbers using one-hot encoding. All numerical features are scaled to a 0-1 range.

**Step 3 — EDA:** The data scientist discovers that customers who added items to their cart are 5x more likely to purchase. Customers who visited more than 3 product pages are 3x more likely. Mobile users convert at half the rate of desktop users.

**Step 4 — Feature Engineering:** New features are created: "days since last visit," "ratio of cart additions to page views," "average time per product page."

**Step 5 — Model Selection:** The team tries Logistic Regression, Random Forest, and XGBoost. They choose XGBoost because it performs best on the validation set.

**Step 6 — Training:** The model is trained on 400,000 customers (80% of data) for 100 epochs. Loss decreases steadily.

**Step 7 — Evaluation:** On the held-out test set (100,000 customers), the model achieves 78% accuracy, 82% precision, and 71% recall. The team decides this is good enough to deploy.

**Step 8 — Deployment:** The model is integrated into the marketing platform. Customers predicted to purchase receive targeted discounts. Those predicted not to purchase receive re-engagement emails.

**The tester's role:** Testing the prediction API, verifying edge cases (what happens for new customers with no history?), checking that the model does not discriminate based on location or device, monitoring prediction accuracy in production, and ensuring the system degrades gracefully when the model is unavailable.

---

## Key Takeaways

Let us summarise everything in this lesson:

1. **Machine Learning is teaching computers to learn from data** rather than following explicitly programmed rules. The computer discovers its own rules by studying examples.

2. **Traditional Programming vs ML:** In traditional programming, humans write rules. In ML, humans provide data and the computer figures out the rules.

3. **Three types of ML:**
   - **Supervised Learning** — learns from labelled data (input + correct output). Used for classification and regression.
   - **Unsupervised Learning** — finds hidden patterns in unlabelled data. Used for clustering, anomaly detection, and dimensionality reduction.
   - **Reinforcement Learning** — learns by interacting with an environment, receiving rewards for good actions. Used in game AI, robotics, and autonomous systems.

4. **The ML lifecycle** follows eight steps: Data Collection → Data Preparation → EDA → Feature Engineering → Model Selection → Training → Evaluation → Deployment & Monitoring.

5. **Features** are the input variables (what the model sees). **Labels** are the output variable (what the model predicts). In Supervised Learning, the model learns the mapping from features to labels.

6. **Key terminologies** — model, algorithm, dataset, training data, test data, loss, accuracy, parameters, hyperparameters, overfitting, underfitting, epoch, batch size — are the vocabulary of ML. Knowing them lets you communicate effectively with data science teams.

7. **ML systems have unique failure modes** — data bias, adversarial attacks, concept drift, and data leakage. Traditional testing approaches must be extended to cover these.

8. **Testers are essential to ML quality.** You do not need to build models, but you must understand them well enough to test them effectively, ask the right questions, and ensure fairness, reliability, and robustness.

---

## What Comes Next

In Lesson 3, we will dive into **Deep Learning** — the subset of Machine Learning that uses neural networks with many layers. We will explore how neurons work, how layers stack together, and why Deep Learning has been responsible for the recent explosion in AI capabilities. If Machine Learning is teaching a child to recognise fruits by showing pictures, Deep Learning is giving that child an entire visual cortex.

See you in the next lesson.
