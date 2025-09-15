import { Arg, Field, InputType, Mutation, Query, Resolver } from "type-graphql";
import { Country } from "../entities/Country";

@InputType()
class CountryCreateInput {
  @Field()
  code!: string;

  @Field()
  name!: string;

  @Field()
  emoji!: string;

  @Field()
  continentCode!: string;
}

@Resolver(Country)
export class CountryResolver {
  @Mutation(() => Country)
  async addCountry(@Arg("data") data: CountryCreateInput): Promise<Country> {
    const exists = await Country.findOne({ where: { code: data.code } });
    if (exists) {
      throw new Error("COUNTRY_CODE_ALREADY_EXISTS");
    }
    const country = Country.create({ ...data });
    return await country.save();
  }

  @Query(() => [Country])
  async countries(): Promise<Country[]> {
    return Country.find();
  }

  @Query(() => Country, { nullable: true })
  async country(@Arg("code") code: string): Promise<Country | null> {
    return Country.findOne({ where: { code } });
  }

  @Query(() => [Country])
  async countriesByContinent(
    @Arg("continentCode") continentCode: string
  ): Promise<Country[]> {
    return Country.find({ where: { continentCode } });
  }
}
