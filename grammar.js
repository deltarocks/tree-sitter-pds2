const IDENT = /[a-zA-Z_][a-zA-Z_0-9]*/;

function sep1(rule, separator) {
    return seq(rule, repeat(seq(separator, rule)));
}

function commaList(rule) {
    return optional(seq(sep1(rule, ','), optional(',')));
}

export default grammar({
    name: 'pds',
    file_types: ['pds', 'txtpds'],

    word: $ => $.identifier,

    extras: $ => [/\s/, $.comment],

    rules: {
        source_file: $ => choice(
            seq(repeat($.block_attribute), repeat($.statement)),
            $._expression,
        ),

        block_attribute: $ => seq(
            '@!',
            field('name', $.identifier),
            $.value_chain,
        ),

        attribute: $ => seq(
            '@',
            field('name', $.identifier),
            $.value_chain,
        ),

        statement: $ => seq(
            repeat($.attribute),
            $.value_chain,
            ';',
        ),

        value_chain: $ => sep1($._expression, '=>'),

        _expression: $ => choice(
            $.binary_expression,
            $.parenthesized_expression,
            $._value,
        ),

        binary_expression: $ => choice(
            ...[
                ['..', 1],
                ['+', 2],
                ['-', 2],
                ['*', 3],
                ['/', 3],
            ].map(([operator, precedence]) => prec.left(precedence, seq(
                field('left', $._expression),
                field('operator', operator),
                field('right', $._expression),
            ))),
        ),

        parenthesized_expression: $ => seq('(', $._expression, ')'),

        _value: $ => choice(
            $.string,
            $.string_block,
            $.bytes,
            $.bits,
            $.nibbles,
            $.hex_bytes,
            $.number,
            $.float,
            $.list,
            $.record,
            $.pattern_at,
            $.pattern_bind,
            $.item,
            $.reference,
        ),

        list: $ => seq('[', commaList($._expression), ']'),

        record: $ => seq(
            '(',
            optional(choice(
                $.record_rest,
                seq(
                    sep1($.record_field, ','),
                    optional(seq(',', optional($.record_rest))),
                ),
            )),
            ')',
        ),

        record_rest: _ => '..',

        record_field: $ => seq(
            field('name', $.identifier),
            ':',
            field('value', $._expression),
        ),

        pattern_bind: $ => seq(
            '$',
            field('name', alias(token.immediate(IDENT), $.identifier)),
        ),

        pattern_at: $ => prec.right(1, seq(
            '$',
            field('name', alias(token.immediate(IDENT), $.identifier)),
            '@',
            field('pattern', $._value),
        )),

        item: $ => prec.right(seq(
            field('path', $.path),
            optional(field('arguments', $.arguments)),
            optional(field('body', $.block)),
        )),

        path: $ => seq(
            optional($.root),
            repeat(seq(field('namespace', $.identifier), '::')),
            field('name', $.identifier),
        ),

        root: _ => token('root::'),

        arguments: $ => seq('(', commaList($.argument), ')'),

        argument: $ => seq(
            optional(seq(field('name', $.identifier), ':')),
            field('value', choice($.renamed, $._expression)),
        ),

        renamed: $ => seq(
            field('path', $.path),
            'as',
            field('alias', $.identifier),
        ),

        block: $ => seq(
            '{',
            repeat($.block_attribute),
            repeat($.statement),
            '}',
        ),

        reference: _ => token(seq(
            choice('./', repeat1('../')),
            sep1(seq(optional(choice('@', '$', '.')), IDENT), '/'),
        )),

        string: _ => token(/"([^"\\\n]|\\[\\"nrt0]|\\u\{[0-9a-fA-F]{1,6}\})*"/),
        string_block: _ => token(/"""\r?\n([^"]|"[^"]|""[^"])*"""/),
        bytes: _ => token(/b"([^"\\\n]|\\[\\"nrt0]|\\x[0-9a-fA-F]{2})*"/),
        bits: _ => token(/'b[01]+/),
        nibbles: _ => token(/'h[0-9a-fA-F]+/),
        hex_bytes: _ => token(/'x[0-9a-fA-F]+/),

        number: _ => token(choice(/-?0x[0-9a-fA-F]+/, /-?0b[01]+/, /-?[0-9]+/)),
        float: _ => token(/-?[0-9]+(\.[0-9]+([eE][+-]?[0-9]+)?|[eE][+-]?[0-9]+)/),

        comment: _ => token(seq('//', /[^\r\n]*/)),

        identifier: _ => IDENT,
    },
});
