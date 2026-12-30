using DawesRollViewerAPI.Interface;
using DawesRollViewerAPI.Model;
using DawesRollViewerAPI.ViewModel;

namespace DawesRollViewerAPI.Mapping
{
    public class Mapping : IMapping
    {
        public IndianViewModel MapEntityToViewModel(Indian indian)
        {
            IndianViewModel indianViewModel = new IndianViewModel();
            indianViewModel.ID = indian.ID;
            indianViewModel.Tribe = indian.Tribe;
            indianViewModel.Page = indian.Page;
            indianViewModel.LastName = indian.LastName;
            indianViewModel.FirstName = indian.FirstName;
            indianViewModel.MiddleName = indian.MiddleName;
            indianViewModel.Suffix = indian.Suffix;
            indianViewModel.Age = indian.Age;
            indianViewModel.Year = indian.Year;
            indianViewModel.Sex = indian.Sex;
            indianViewModel.Source = indian.Source;
            indianViewModel.TribeRelationship = indian.TribeRelationship;
            return indianViewModel;
        }

        public Indian MapViewModelToEntity(IndianViewModel indianViewModel)
        {
            Indian indian = new Indian();
            indian.ID = indianViewModel.ID;
            indian.Tribe = indianViewModel.Tribe;
            indian.Page = indianViewModel.Page;
            indian.LastName = indianViewModel.LastName;
            indian.FirstName = indianViewModel.FirstName;
            indian.MiddleName = indianViewModel.MiddleName;
            indian.Suffix = indianViewModel.Suffix;
            indian.Age = indianViewModel.Age;
            indian.Year = indianViewModel.Year;
            indian.Sex = indianViewModel.Sex;
            indian.Source = indianViewModel.Source;
            indian.TribeRelationship = indianViewModel.TribeRelationship;
            return indian;
        }
        public DawesRollIndianViewModel MapDawesRollEntityToDawesRollViewModel(DawesRollIndian indian)
        {
            DawesRollIndianViewModel indianViewModel = new DawesRollIndianViewModel();
            indianViewModel.ID = indian.ID;
            indianViewModel.Tribe = indian.Tribe;
            indianViewModel.Page = indian.Page;
            indianViewModel.LastName = indian.LastName;
            indianViewModel.FirstName = indian.FirstName;
            indianViewModel.MiddleName = indian.MiddleName;
            indianViewModel.Suffix = indian.Suffix;
            indianViewModel.Age = indian.Age;
            indianViewModel.Year = indian.Year;
            indianViewModel.Sex = indian.Sex;
            indianViewModel.Blood = indian.Blood;
            indianViewModel.Relationship = indian.Relationship;
            indianViewModel.RollNum = indian.RollNum;
            indianViewModel.Source = indian.Source;
            indianViewModel.Decision = indian.Decision;
            indianViewModel.CardLink = indian.CardLink;
            indianViewModel.CardImageLink = indian.CardImageLink;
            indianViewModel.DocketLink = indian.DocketLink;
            indianViewModel.DocketImageLink = indian.DocketImageLink;
            indianViewModel.TribeRelationship = indian.TribeRelationship;
            return indianViewModel;
        }

        public DawesRollIndian MapDawesRollViewModelToDawesRollEntity(DawesRollIndianViewModel indianViewModel)
        {
            DawesRollIndian indian = new DawesRollIndian();
            indian.ID = indianViewModel.ID;
            indian.Tribe = indianViewModel.Tribe;
            indian.Page = indianViewModel.Page;
            indian.LastName = indianViewModel.LastName;
            indian.FirstName = indianViewModel.FirstName;
            indian.MiddleName = indianViewModel.MiddleName;
            indian.Suffix = indianViewModel.Suffix;
            indian.Age = indianViewModel.Age;
            indian.Year = indianViewModel.Year;
            indian.Sex = indianViewModel.Sex;
            indian.Blood = indianViewModel.Blood;
            indian.Relationship = indianViewModel.Relationship;
            indian.RollNum = indianViewModel.RollNum;
            indian.Source = indianViewModel.Source;
            indian.Decision = indianViewModel.Decision;
            indian.CardLink = indianViewModel.CardLink;
            indian.CardImageLink = indianViewModel.CardImageLink;
            indian.DocketLink = indianViewModel.DocketLink;
            indian.DocketImageLink = indianViewModel.DocketImageLink;
            indian.TribeRelationship = indianViewModel.TribeRelationship;
            return indian;
        }

        public CatawbaRollIndianViewModel MapCatawbaRollEntityToCatawbaRollViewModel(CatawbaRollIndian indian)
        {
            CatawbaRollIndianViewModel indianViewModel = new CatawbaRollIndianViewModel();
            indianViewModel.ID = indian.ID;
            indianViewModel.Tribe = indian.Tribe;
            indianViewModel.Page = indian.Page;
            indianViewModel.LastName = indian.LastName;
            indianViewModel.FirstName = indian.FirstName;
            indianViewModel.MiddleName = indian.MiddleName;
            indianViewModel.Suffix = indian.Suffix;
            indianViewModel.Age = indian.Age;
            indianViewModel.Year = indian.Year;
            indianViewModel.Sex = indian.Sex;
            indianViewModel.BirthYear = indian.BirthYear;
            indianViewModel.BirthState = indian.BirthState;
            indianViewModel.FatherName = indian.FatherName;
            indianViewModel.MotherName = indian.MotherName;
            indianViewModel.CensusYear = indian.CensusYear;
            indianViewModel.CensusLocation = indian.CensusLocation;
            indianViewModel.Source = indian.Source;
            indianViewModel.CensusLink = indian.CensusLink;
            indianViewModel.CatawbaRollsLink = indian.CatawbaRollsLink;
            return indianViewModel;
        }

        public CatawbaRollIndian MapCatawbaRollViewModelToCatawbaRollEntity(CatawbaRollIndianViewModel indianViewModel)
        {
            CatawbaRollIndian indian = new CatawbaRollIndian();
            indian.ID = indianViewModel.ID;
            indian.Tribe = indianViewModel.Tribe;
            indian.Page = indianViewModel.Page;
            indian.LastName = indianViewModel.LastName;
            indian.FirstName = indianViewModel.FirstName;
            indian.MiddleName = indianViewModel.MiddleName;
            indian.Suffix = indianViewModel.Suffix;
            indian.Age = indianViewModel.Age;
            indian.Year = indianViewModel.Year;
            indian.Sex = indianViewModel.Sex;
            indian.BirthYear = indianViewModel.BirthYear;
            indian.BirthState = indianViewModel.BirthState;
            indian.FatherName = indianViewModel.FatherName;
            indian.MotherName = indianViewModel.MotherName;
            indian.CensusYear = indianViewModel.CensusYear;
            indian.CensusLocation = indianViewModel.CensusLocation;
            indian.Source = indianViewModel.Source;
            indian.CensusLink = indianViewModel.CensusLink;
            indian.CatawbaRollsLink = indianViewModel.CatawbaRollsLink;
            return indian;
        }

        public GuionMillerIndianViewModel MapGuionMillerRollEntityToGuionMillerRollViewModel(GuionMillerIndian indian)
        {
            GuionMillerIndianViewModel indianViewModel = new GuionMillerIndianViewModel();
            indianViewModel.ID = indian.ID;
            indianViewModel.Tribe = indian.Tribe;
            indianViewModel.Page = indian.Page;
            indianViewModel.LastName = indian.LastName;
            indianViewModel.FirstName = indian.FirstName;
            indianViewModel.MiddleName = indian.MiddleName;
            indianViewModel.Suffix = indian.Suffix;
            indianViewModel.Age = indian.Age;
            indianViewModel.RollNum = indian.RollNum;
            indianViewModel.Year = indian.Year;
            indianViewModel.Sex = indian.Sex;
            indianViewModel.State = indian.State;
            indianViewModel.RollLink = indian.RollLink;
            indianViewModel.CensusLink = indian.CensusLink;
            indianViewModel.Source = indian.Source;
            return indianViewModel;     
        }

        public GuionMillerIndian MapGuionMillerRollViewModelToGuionMillerRollEntity(GuionMillerIndianViewModel indianViewModel)
        {
            GuionMillerIndian indian = new GuionMillerIndian();
            indian.ID = indianViewModel.ID;
            indian.Tribe = indianViewModel.Tribe;
            indian.Page = indianViewModel.Page;
            indian.LastName = indianViewModel.LastName;
            indian.FirstName = indianViewModel.FirstName;
            indian.MiddleName = indianViewModel.MiddleName;
            indian.Suffix = indianViewModel.Suffix;
            indian.Age = indianViewModel.Age;
            indian.Year = indianViewModel.Year;
            indian.Sex = indianViewModel.Sex;
            indian.State = indianViewModel.State;
            indian.RollLink = indianViewModel.RollLink;
            indian.CensusLink = indianViewModel.CensusLink;
            indian.RollNum = indianViewModel.RollNum;
            indian.Source = indianViewModel.Source;
            return indian;
        }
    }
}
          