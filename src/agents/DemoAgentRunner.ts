import {
    analyzeFailure
} from "./DemoFailureAgent";


async function main():
Promise<void> {

    console.log(
        "\n===== QA DEMO AI AGENT =====\n"
    );


    const filePath =
        "agent-input/latest-failure.txt";


    console.log(
        `Reading failure file: ${filePath}`
    );


    const result =
        await analyzeFailure(
            filePath
        );


    console.log(
        "\nFailure Category:"
    );

    console.log(
        result.category
    );


    console.log(
        "\nSummary:"
    );

    console.log(
        result.summary
    );


    console.log(
        "\nLikely File:"
    );

    console.log(
        result.likelyFile
    );


    console.log(
        "\nRecommended Actions:"
    );


    result.recommendedActions
        .forEach(
            (
                action,
                index
            ) => {

                console.log(
                    `${index + 1}. ${action}`
                );
            }
        );


    console.log(
        "\nConfidence:"
    );

    console.log(
        result.confidence
    );


    console.log(
        "\n============================\n"
    );
}


main().catch(
    error => {

        console.error(
            "Demo Agent execution failed:",
            error
        );

        process.exitCode = 1;
    }
);