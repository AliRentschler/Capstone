Capstone plan

1. The request:
The original tracker found which of your job applications need a follow-up today without reading each one, and the goal of this Capstone plan is to extend the capability of my original job-application tracker by adding a count by role level (e.g. manager, director, senior) with industry count (e.g. banking, insurance, manufacturing) added as a stretch goal if time allows.

2. Questions to ask (with the answers)
Question 1. Data structure: Does each application in your existing applications array already have a role and industry property, or would you need to add them? Answer 1. I need to add a role and industry to each application - or if I can write code to automatically extract the job level, I would prefer that.

Question 2.  Role categories: Do you want to count applications by a fixed set of role levels (manager, director, senior), or should the tracker count whatever role levels appear in your data? Answer 2. It should count what appears in the data, but roles should be consolidated/normalized as much as possible to prevent a meaningless count.


Question 3. Industry categories: Should the industry count work the same way, counting whatever industries appear in your applications, or only specific industries such as banking, insurance, and aviation? Answer 3. Same answer as 2 (above).


Question 4. Display: How do you envision seeing the results? For example, would two simple summaries in the console be sufficient, or do you want the counts displayed on your webpage? Answer 4. I envision seeing this displayed in the Monday report below the summary counts.


Question 5.  Definition of done: How many sample applications do you want to use to demonstrate that both counts work correctly? Would five to eight records be enough? Answer 5. Yes, that is enough.

3. Inputs
company, job title, daysAgo, status, response

Note: I will attempt automatic categorization first, with manual categorization (adding the level property into each application) of role level as my fallback.

4. Steps
Sort by daysAgo
Apply rules to filter down to only the applications you want to follow up on

5. Outputs
A count of job levels and industries below the summary counts in the Monday Report. 

6. Test cases (input row, expected result, why)
Row: 7 (original sample data - not yet revised for higher level roles) expected results: this would show up in the “Other” category why: this would pull the jobCategory “assistant” if I had “assistant” in the categories to count. But I’m only looking for higher level roles, like Director, Manager, Senior.
Row: 18 expected results: this would show up in the “Other” category why: this doesn’t have any of the roleCategories I’m counting.
Row: 11 expected results: this would show up in the “Other” category why: this doesn’t have any of the roleCategories I’m counting.


7. Pseudocode
If the title contains “Senior”, assign Senior.
Otherwise, if it contains “Manager”, assign Manager.
Otherwise, if it contains “Director”, assign Director.
Otherwise, assign Other.
Note: the order of my rules will determine the winning category if a title matches multiple rules. For this capstone, I’m prioritizing the highest organizational level so if there’s a job title such as “Senior Manager”, it will store “Manager” 
For example:
Director beats Senior.
Manager beats Senior.
Senior applies only when Manager or Director doesn’t appear.
