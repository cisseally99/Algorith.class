Algorithm Sentence_Analysis
// This algorithm reads a sentence ending with a point ('.')
// and determines the number of characters, words, and vowels.


    // Step 1: Initialize counters
    length = 0
    words = 1
    vowels = 0

    // Step 2: Read the first character
    Read CH

    // Step 3: Repeat until the point '.' is reached
    WHILE (CH = '.')
        // Count total characters
        length = length + 1

        // Count words (each space marks a new word)
        IF (CH = ' ') THEN
            words ← words + 1
     

        // Count vowels (both lowercase and uppercase)
        IF (CH = 'A' OR CH = 'E' OR CH = 'I' OR CH = 'O' OR CH = 'U' OR
            CH = 'a' OR CH = 'e' OR CH = 'i' OR CH = 'o' OR CH = 'u') THEN
            vowels = vowels + 1
       

    // Step 4: Display results
    Write "Length of the sentence: ", length
    Write "Number of words: ", words
    Write "Number of vowels: ", vowels
