const questions = document.querySelectorAll("details");

questions.forEach((question) => {

    question.addEventListener("toggle", () => {

        if (question.open) {

            questions.forEach((otherQuestion) => {

                if (otherQuestion !== question) {
                    otherQuestion.open = false;
                }

            });
        }
    });
});