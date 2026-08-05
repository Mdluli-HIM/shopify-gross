from __future__ import annotations

import json
import re
from pathlib import Path
from typing import Optional

ROOT = Path(__file__).resolve().parents[1]
FEATURES_DIR = ROOT / "src" / "features"

OUTPUT_FILE = (
    FEATURES_DIR
    / "search"
    / "data"
    / "search-catalog.generated.ts"
)

IGNORED_NAME_PARTS = (
    ".before-",
    ".backup",
    ".broken-",
    ".slow-",
    ".generated.",
)


def find_object_ranges(
    source: str,
) -> list[tuple[int, int]]:
    """Find JavaScript/TypeScript object ranges in one linear pass."""

    stack: list[int] = []
    ranges: list[tuple[int, int]] = []

    quote: Optional[str] = None
    escaped = False
    line_comment = False
    block_comment = False

    index = 0
    source_length = len(source)

    while index < source_length:
        character = source[index]

        next_character = (
            source[index + 1]
            if index + 1 < source_length
            else ""
        )

        if line_comment:
            if character == "\n":
                line_comment = False

            index += 1
            continue

        if block_comment:
            if (
                character == "*"
                and next_character == "/"
            ):
                block_comment = False
                index += 2
                continue

            index += 1
            continue

        if quote is not None:
            if escaped:
                escaped = False
            elif character == "\\":
                escaped = True
            elif character == quote:
                quote = None

            index += 1
            continue

        if (
            character == "/"
            and next_character == "/"
        ):
            line_comment = True
            index += 2
            continue

        if (
            character == "/"
            and next_character == "*"
        ):
            block_comment = True
            index += 2
            continue

        if character in ('"', "'", "`"):
            quote = character
            index += 1
            continue

        if character == "{":
            stack.append(index)

        elif character == "}" and stack:
            object_start = stack.pop()

            ranges.append(
                (
                    object_start,
                    index + 1,
                )
            )

        index += 1

    return ranges


def decode_string(
    value: str,
) -> str:
    return (
        value
        .replace(r"\"", '"')
        .replace(r"\'", "'")
        .replace(r"\n", " ")
        .replace(r"\t", " ")
        .replace(r"\\", "\\")
        .strip()
    )


def string_property(
    source: str,
    property_name: str,
) -> Optional[str]:
    double_quote_pattern = re.compile(
        rf'''
        \b{re.escape(property_name)}
        \s*:\s*
        "
        (?P<value>
          (?:\\.|[^"\\])*
        )
        "
        ''',
        re.VERBOSE,
    )

    single_quote_pattern = re.compile(
        rf"""
        \b{re.escape(property_name)}
        \s*:\s*
        '
        (?P<value>
          (?:\\.|[^'\\])*
        )
        '
        """,
        re.VERBOSE,
    )

    for pattern in (
        double_quote_pattern,
        single_quote_pattern,
    ):
        match = pattern.search(source)

        if match:
            return decode_string(
                match.group("value")
            )

    return None


def number_property(
    source: str,
    property_name: str,
) -> Optional[float]:
    pattern = re.compile(
        rf'''
        \b{re.escape(property_name)}
        \s*:\s*
        (?P<value>
          -?\d+(?:\.\d+)?
        )
        ''',
        re.VERBOSE,
    )

    match = pattern.search(source)

    if not match:
        return None

    return float(match.group("value"))


def boolean_property(
    source: str,
    property_name: str,
) -> Optional[bool]:
    pattern = re.compile(
        rf'''
        \b{re.escape(property_name)}
        \s*:\s*
        (?P<value>true|false)
        ''',
        re.VERBOSE,
    )

    match = pattern.search(source)

    if not match:
        return None

    return match.group("value") == "true"


def path_keywords(
    path: Path,
) -> list[str]:
    relative_path = path.relative_to(
        FEATURES_DIR
    )

    keywords: list[str] = []

    for path_part in relative_path.parts:
        cleaned_part = re.sub(
            r"\.(tsx?|jsx?)$",
            "",
            path_part,
        )

        cleaned_part = (
            cleaned_part
            .replace("-", " ")
            .replace("_", " ")
        )

        cleaned_part = re.sub(
            r"\s+",
            " ",
            cleaned_part,
        ).strip()

        if cleaned_part in {
            "",
            "data",
            "components",
            "generated",
        }:
            continue

        keywords.append(cleaned_part)

    return keywords


def normalize_keyword(
    value: str,
) -> str:
    return re.sub(
        r"\s+",
        " ",
        value.lower().strip(),
    )


def source_files() -> list[Path]:
    files = [
        *FEATURES_DIR.rglob("*.ts"),
        *FEATURES_DIR.rglob("*.tsx"),
    ]

    valid_files: list[Path] = []

    for path in files:
        if path == OUTPUT_FILE:
            continue

        if any(
            ignored_part in path.name
            for ignored_part in IGNORED_NAME_PARTS
        ):
            continue

        valid_files.append(path)

    return sorted(valid_files)


def extract_products() -> list[dict]:
    product_candidates: list[dict] = []

    files = source_files()

    print(
        f"Scanning {len(files)} TypeScript files...",
        flush=True,
    )

    for file_number, path in enumerate(
        files,
        start=1,
    ):
        source = path.read_text(
            encoding="utf-8",
            errors="ignore",
        )

        ranges = find_object_ranges(source)

        file_keywords = path_keywords(path)

        for object_start, object_end in ranges:
            object_source = source[
                object_start:object_end
            ]

            product_id = string_property(
                object_source,
                "id",
            )

            title = string_property(
                object_source,
                "title",
            )

            image = string_property(
                object_source,
                "image",
            )

            price = number_property(
                object_source,
                "price",
            )

            if (
                product_id is None
                or title is None
                or image is None
                or price is None
            ):
                continue

            size = (
                string_property(
                    object_source,
                    "size",
                )
                or "Each"
            )

            availability = (
                string_property(
                    object_source,
                    "availability",
                )
                or "Available today"
            )

            previous_price = number_property(
                object_source,
                "previousPrice",
            )

            offer_label = string_property(
                object_source,
                "offerLabel",
            )

            brand = string_property(
                object_source,
                "brand",
            )

            category = string_property(
                object_source,
                "category",
            )

            department = string_property(
                object_source,
                "department",
            )

            unavailable = boolean_property(
                object_source,
                "unavailable",
            )

            available_for_sale = (
                boolean_property(
                    object_source,
                    "availableForSale",
                )
            )

            requires_variant_selection = (
                boolean_property(
                    object_source,
                    "requiresVariantSelection",
                )
            )

            keyword_values = {
                title,
                size,
                availability,
                *file_keywords,
            }

            for optional_keyword in (
                brand,
                category,
                department,
                offer_label,
            ):
                if optional_keyword:
                    keyword_values.add(
                        optional_keyword
                    )

            title_words = re.findall(
                r"[A-Za-z0-9]+",
                title,
            )

            keyword_values.update(
                title_words
            )

            product: dict = {
                "id": product_id,
                "title": title,
                "size": size,
                "price": price,
                "image": image,
                "availability": availability,
                "searchKeywords": sorted(
                    {
                        normalize_keyword(
                            keyword
                        )
                        for keyword in keyword_values
                        if keyword.strip()
                    }
                ),
                "_objectSize": (
                    object_end
                    - object_start
                ),
                "_source": str(
                    path.relative_to(ROOT)
                ),
            }

            if previous_price is not None:
                product[
                    "previousPrice"
                ] = previous_price

            if offer_label:
                product[
                    "offerLabel"
                ] = offer_label

            if unavailable is not None:
                product[
                    "unavailable"
                ] = unavailable

            if (
                available_for_sale
                is not None
            ):
                product[
                    "availableForSale"
                ] = available_for_sale

            if (
                requires_variant_selection
                is not None
            ):
                product[
                    "requiresVariantSelection"
                ] = (
                    requires_variant_selection
                )

            product_candidates.append(
                product
            )

        if (
            file_number % 25 == 0
            or file_number == len(files)
        ):
            print(
                f"Scanned {file_number}/{len(files)} files...",
                flush=True,
            )

    # The smallest object with a given ID is normally
    # the actual product rather than its parent section.
    product_candidates.sort(
        key=lambda product: (
            product["_objectSize"],
            product["title"].lower(),
        )
    )

    products_by_id: dict[str, dict] = {}

    for product in product_candidates:
        product_id = product["id"]

        if product_id in products_by_id:
            continue

        product.pop(
            "_objectSize",
            None,
        )

        product.pop(
            "_source",
            None,
        )

        products_by_id[
            product_id
        ] = product

    return sorted(
        products_by_id.values(),
        key=lambda product: (
            product["title"].lower()
        ),
    )


def typescript_string(
    value: str,
) -> str:
    return json.dumps(
        value,
        ensure_ascii=False,
    )


def format_number(
    value: float,
) -> str:
    if value.is_integer():
        return str(int(value))

    return str(value)


def render_product(
    product: dict,
) -> list[str]:
    lines = [
        "  {",
        (
            "    id: "
            + typescript_string(
                product["id"]
            )
            + ","
        ),
        (
            "    title: "
            + typescript_string(
                product["title"]
            )
            + ","
        ),
        (
            "    size: "
            + typescript_string(
                product["size"]
            )
            + ","
        ),
        (
            "    price: "
            + format_number(
                product["price"]
            )
            + ","
        ),
    ]

    if "previousPrice" in product:
        lines.append(
            "    previousPrice: "
            + format_number(
                product[
                    "previousPrice"
                ]
            )
            + ","
        )

    lines.extend(
        [
            (
                "    image: "
                + typescript_string(
                    product["image"]
                )
                + ","
            ),
            (
                "    availability: "
                + typescript_string(
                    product[
                        "availability"
                    ]
                )
                + ","
            ),
        ]
    )

    for optional_property in (
        "offerLabel",
        "unavailable",
        "availableForSale",
        "requiresVariantSelection",
    ):
        if optional_property not in product:
            continue

        property_value = product[
            optional_property
        ]

        if isinstance(
            property_value,
            bool,
        ):
            rendered_value = (
                "true"
                if property_value
                else "false"
            )
        else:
            rendered_value = (
                typescript_string(
                    property_value
                )
            )

        lines.append(
            f"    {optional_property}: "
            f"{rendered_value},"
        )

    lines.append(
        "    searchKeywords: ["
    )

    for keyword in product[
        "searchKeywords"
    ]:
        lines.append(
            "      "
            + typescript_string(
                keyword
            )
            + ","
        )

    lines.extend(
        [
            "    ],",
            "  },",
        ]
    )

    return lines


def render_catalog(
    products: list[dict],
) -> str:
    lines = [
        (
            'import type { Product } '
            'from "@/features/home/types";'
        ),
        "",
        (
            "export type "
            "SearchCatalogProduct = Product & {"
        ),
        "  searchKeywords: string[];",
        "};",
        "",
        (
            "export const searchCatalog: "
            "SearchCatalogProduct[] = ["
        ),
    ]

    for product in products:
        lines.extend(
            render_product(product)
        )

    lines.extend(
        [
            "];",
            "",
        ]
    )

    return "\n".join(lines)


def main() -> None:
    products = extract_products()

    if not products:
        raise SystemExit(
            "No product objects were found."
        )

    OUTPUT_FILE.parent.mkdir(
        parents=True,
        exist_ok=True,
    )

    OUTPUT_FILE.write_text(
        render_catalog(products),
        encoding="utf-8",
    )

    print(
        (
            "Generated search catalogue "
            f"with {len(products)} products:"
        ),
        flush=True,
    )

    for product in products:
        print(
            f'- {product["title"]}',
            flush=True,
        )


if __name__ == "__main__":
    main()
