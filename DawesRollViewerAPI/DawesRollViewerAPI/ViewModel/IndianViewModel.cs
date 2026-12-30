using Microsoft.AspNetCore.Mvc;
using static DawesRollViewerAPI.Enum.DRVEnum;

namespace DawesRollViewerAPI.ViewModel
{
    public class IndianViewModel
    {
        [BindProperty(BinderType = typeof(int), Name = "ID", SupportsGet = true)]
        public int ID { get; set; }

        [BindProperty(BinderType = typeof(string), Name = "Tribe", SupportsGet = true)]
        public string Tribe { get; set; }

        [BindProperty(BinderType = typeof(int), Name = "Page", SupportsGet = true)]
        public int Page { get; set; }

        [BindProperty(BinderType = typeof(string), Name = "LastName", SupportsGet = true)]
        public string LastName { get; set; }

        [BindProperty(BinderType = typeof(Nullable), Name = "FirstName", SupportsGet = true)]
        public string? FirstName  { get; set; }

        [BindProperty(BinderType = typeof(Nullable), Name = "MiddleName", SupportsGet = true)]
        public string? MiddleName { get; set; }

        [BindProperty(BinderType = typeof(Nullable), Name = "Suffix", SupportsGet = true)]
        public string? Suffix { get; set; }

        [BindProperty(BinderType = typeof(Nullable), Name = "Age", SupportsGet = true)]
        public int? Age { get; set; }

        [BindProperty(BinderType = typeof(Nullable), Name = "YearOrYears", SupportsGet = true)]
        // public YearOrYears Year { get; set; }
        public string? Year { get; set; }

        [BindProperty(BinderType = typeof(Nullable), Name = "Sex", SupportsGet = true)]
        // public Sex Sex { get; set; }
        public string? Sex { get; set; }


        [BindProperty(BinderType = typeof(Nullable), Name = "Source", SupportsGet = true)]
        public string? Source { get; set; }

        [BindProperty(BinderType = typeof(Nullable), Name = "TribeRelationship", SupportsGet = true)]
        public string? TribeRelationship { get; set; }

    }

    public class DawesRollIndianViewModel : IndianViewModel
    {

        [BindProperty(Name = "Blood", SupportsGet = true)]
        public string? Blood { get; set; }

        [BindProperty(BinderType = typeof(Nullable), Name = "Relationship", SupportsGet = true)]
        // public Relationship Relationship { get; set; }
        public string? Relationship { get; set; }

        [BindProperty(BinderType = typeof(Nullable), Name = "RollNum", SupportsGet = true)]
        public int? RollNum { get; set; }

        [BindProperty(BinderType = typeof(Nullable), Name = "Decision", SupportsGet = true)]
        public string? Decision { get; set; }

        [BindProperty(BinderType = typeof(Nullable), Name = "CardLink", SupportsGet = true)]
        public string? CardLink { get; set; }

        [BindProperty(BinderType = typeof(Nullable), Name = "DocketLink", SupportsGet = true)]
        public string? DocketLink { get; set; }
        
        [BindProperty(BinderType = typeof(Nullable), Name = "CardImageLink", SupportsGet = true)]
        public string? CardImageLink { get; set; }

        [BindProperty(BinderType = typeof(Nullable), Name = "DocketImageLink", SupportsGet = true)]
        public string? DocketImageLink { get; set; }

    }

    public class CatawbaRollIndianViewModel : IndianViewModel
    {
        [BindProperty(BinderType = typeof(Nullable), Name = "BirthYear", SupportsGet = true)]
        public string? BirthYear { get; set; }
        [BindProperty(BinderType = typeof(Nullable), Name = "BirthState", SupportsGet = true)]
        public string? BirthState { get; set; }
        [BindProperty(BinderType = typeof(Nullable), Name = "FatherName", SupportsGet = true)]
        public string? FatherName { get; set; }
        [BindProperty(BinderType = typeof(Nullable), Name = "MotherName", SupportsGet = true)]
        public string? MotherName { get; set; }
        [BindProperty(BinderType = typeof(Nullable), Name = "CensusYear", SupportsGet = true)]
        public int? CensusYear { get; set; }
        [BindProperty(BinderType = typeof(Nullable), Name = "CensusLocation", SupportsGet = true)]
        public string? CensusLocation { get; set; }
        [BindProperty(BinderType = typeof(Nullable), Name = "CensusLink", SupportsGet = true)]
        public string? CensusLink { get; set; }

        [BindProperty(BinderType = typeof(Nullable), Name = "CatawbaRollsLink", SupportsGet = true)]
        public string? CatawbaRollsLink { get; set; }
    }

    public class GuionMillerIndianViewModel : IndianViewModel
    {
        [BindProperty(BinderType = typeof(Nullable), Name = "State", SupportsGet = true)]
        public string? State { get; set; }
        [BindProperty(BinderType = typeof(Nullable), Name = "RollLink", SupportsGet = true)]
        public string? RollLink { get; set; }
        [BindProperty(BinderType = typeof(Nullable), Name = "CensusLink", SupportsGet = true)]
        public string? CensusLink { get; set; }

        [BindProperty(BinderType = typeof(Nullable), Name = "RollNum", SupportsGet = true)]
        public int? RollNum { get; set; }
    }   
}
