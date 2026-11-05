/** 
 * This regex pattern (or similar) are commonly used to validate numbers from strings.
 * Perfect for the problem we have. Not perfect for every kind of number.
 * But, we are looking for simple floating point or integer entries, within 
 * a valid range so it's very nice.
 *
 * How to read the pattern:
 *   ^         Open the match. It must apply at the start of the text, so no "abc2.0"
 *   -?        An optional minus sign. The ? makes the piece before it optional.
 *   ( | )     A group holding two options. The text must match one or the other.
 *   \d+       First option: one or more digits, such as the "2" in "2.75".
 *   \.?       A decimal point, which is optional. The \ is for literal . character.
 *   \d*       Zero or more digits after the decimal point, which allows both "2.75" and "5.".
 *   \.\d+     Second option: a decimal point followed by one or more digits, such as ".5".
 *   $         Close the match, must reach the end of the text, so "2.0abc" is rejected.
 */ 
const NUMBER_REGEX = /^-?(\d+\.?\d*|\.\d+)$/;

// TEMPORARY! please review this range, 50 may be too much - Arlen 10/30
export const MAX_VALUE = 50.0;
export const MIN_VALUE = -50.0;

/**
 * Parse the text from a matrix input field. Validates whether or not the entry is a valid number.
 * @param {string} entry The text entered by the user. 
 * @returns {{ value: number, error: null} | { value: null, error: string}}
 * The parsed number, or an error message if the text is not a valid entry. { value, error }
 */
export default function parseEntry(entry) {
    let trimmed = entry.trim();

    if (trimmed === '') {
        return { value: null, error: 'Enter a number.'};
    }

    //if string fails the regex
    if (!NUMBER_REGEX.test(trimmed)) {
        return { value: null, error: '"' + trimmed + '" is not a valid number.'};
    }

    // Number() will succeed on valid entries, so before this point we hope to catch
    // bad entries
    let trimmedNumber = Number(trimmed);

    //out of range check
    if (trimmedNumber > MAX_VALUE || trimmedNumber < MIN_VALUE) {
        return { value: null, error: '"' + trimmedNumber + 
            '" is out of range [' + MIN_VALUE + ', ' + MAX_VALUE + ']'};
    }

    return { value: trimmedNumber, error: null };
}